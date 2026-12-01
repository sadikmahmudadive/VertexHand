/* Server-side Firebase Auth ID token verification via Identity Toolkit REST API.
   Keeps API routes secure without requiring a separate firebase-admin service account. */

export async function verifyFirebaseRequest(request) {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    // Firebase isn't configured yet (local preview mode)
    return { ok: true, mode: "local", email: "admin@mail.com", uid: "local-admin" };
  }

  const authHeader = request.headers.get("authorization") || "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return { ok: false, error: "Missing Authorization bearer token." };
  }

  const idToken = match[1].trim();
  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
        cache: "no-store",
      },
    );

    if (!res.ok) {
      return { ok: false, error: "Invalid or expired Firebase session." };
    }

    const data = await res.json();
    const user = data?.users?.[0];
    if (!user?.localId) {
      return { ok: false, error: "Unauthorized user." };
    }

    return {
      ok: true,
      mode: "firebase",
      uid: user.localId,
      email: user.email || "",
    };
  } catch {
    return { ok: false, error: "Failed to verify Firebase session." };
  }
}
