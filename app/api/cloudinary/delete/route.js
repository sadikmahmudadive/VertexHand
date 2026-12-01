import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { verifyFirebaseRequest } from "@/lib/serverAuth";

export const runtime = "nodejs";

export async function POST(request) {
  const auth = await verifyFirebaseRequest(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: 401 });
  }

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "";
  const apiKey = process.env.CLOUDINARY_API_KEY || "";
  const apiSecret = process.env.CLOUDINARY_API_SECRET || "";

  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      {
        deletedRemote: false,
        note: "Signed Cloudinary credentials not configured; removed from media library only.",
      },
      { status: 200 },
    );
  }

  try {
    const body = await request.json();
    const publicId = String(body?.publicId || "").trim();
    if (!publicId) {
      return NextResponse.json({ error: "Missing publicId." }, { status: 400 });
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const sigStr = `public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
    const signature = crypto.createHash("sha1").update(sigStr).digest("hex");

    const form = new FormData();
    form.append("public_id", publicId);
    form.append("timestamp", String(timestamp));
    form.append("api_key", apiKey);
    form.append("signature", signature);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/destroy`,
      { method: "POST", body: form },
    );
    const data = await res.json();

    return NextResponse.json({
      deletedRemote: res.ok && (data.result === "ok" || data.result === "not found"),
      result: data.result || null,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to delete asset from Cloudinary." },
      { status: 500 },
    );
  }
}
