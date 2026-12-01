import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { verifyFirebaseRequest } from "@/lib/serverAuth";

export const runtime = "nodejs";

function getCloudinaryConfig() {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "";
  const apiKey = process.env.CLOUDINARY_API_KEY || "";
  const apiSecret = process.env.CLOUDINARY_API_SECRET || "";
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "";
  const folder = process.env.CLOUDINARY_UPLOAD_FOLDER || "vertexhand";

  const signedReady = Boolean(cloudName && apiKey && apiSecret);
  const unsignedReady = Boolean(cloudName && uploadPreset);

  return {
    cloudName,
    apiKey,
    apiSecret,
    uploadPreset,
    folder,
    signedReady,
    unsignedReady,
    configured: signedReady || unsignedReady,
    mode: signedReady ? "signed" : unsignedReady ? "unsigned" : "unconfigured",
  };
}

function signParams(params, apiSecret) {
  const str = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return crypto.createHash("sha1").update(str + apiSecret).digest("hex");
}

export async function GET() {
  const cfg = getCloudinaryConfig();
  return NextResponse.json({
    configured: cfg.configured,
    mode: cfg.mode,
    cloudName: cfg.cloudName || null,
    folder: cfg.folder,
  });
}

export async function POST(request) {
  const auth = await verifyFirebaseRequest(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: 401 });
  }

  const cfg = getCloudinaryConfig();
  if (!cfg.configured) {
    return NextResponse.json(
      {
        error:
          "Cloudinary is not configured. Set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME along with CLOUDINARY_API_KEY & CLOUDINARY_API_SECRET (or NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET) in .env.local.",
      },
      { status: 500 },
    );
  }

  try {
    const incoming = await request.formData();
    const file = incoming.get("file");
    const customFolder = String(incoming.get("folder") || cfg.folder).replace(/[^a-zA-Z0-9/_-]/g, "");

    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/gif",
      "image/svg+xml",
      "image/avif",
      "image/x-icon",
    ];
    if (file.type && !allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: `Unsupported file type: ${file.type}` },
        { status: 400 },
      );
    }

    const maxBytes = 10 * 1024 * 1024; // 10MB
    if (file.size > maxBytes) {
      return NextResponse.json(
        { error: "File exceeds the 10MB limit." },
        { status: 400 },
      );
    }

    const outForm = new FormData();
    outForm.append("file", file, file.name || "upload");

    if (cfg.signedReady) {
      const timestamp = Math.floor(Date.now() / 1000);
      const paramsToSign = { folder: customFolder, timestamp };
      const signature = signParams(paramsToSign, cfg.apiSecret);
      outForm.append("folder", customFolder);
      outForm.append("timestamp", String(timestamp));
      outForm.append("api_key", cfg.apiKey);
      outForm.append("signature", signature);
    } else {
      outForm.append("upload_preset", cfg.uploadPreset);
      if (customFolder) outForm.append("folder", customFolder);
    }

    const uploadRes = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(cfg.cloudName)}/image/upload`,
      { method: "POST", body: outForm },
    );

    const data = await uploadRes.json();
    if (!uploadRes.ok) {
      return NextResponse.json(
        { error: data?.error?.message || "Cloudinary upload failed." },
        { status: uploadRes.status },
      );
    }

    return NextResponse.json({
      url: data.secure_url,
      publicId: data.public_id,
      width: data.width || 0,
      height: data.height || 0,
      format: data.format || "",
      bytes: data.bytes || 0,
      name: file.name || data.original_filename || "image",
      uploadedBy: auth.email || "admin@mail.com",
    });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Unexpected upload error." },
      { status: 500 },
    );
  }
}
