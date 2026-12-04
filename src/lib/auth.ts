import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "tf_admin_session";
const DEFAULT_EMAIL = process.env.ADMIN_EMAIL || "admin@techforbs.com";
const DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || "TechForbs@2026";
const AUTH_SECRET =
  process.env.AUTH_SECRET || "techforbs-portfolio-secret-key-change-in-prod";

interface SessionPayload {
  email: string;
  role: "admin";
  exp: number;
}

function signPayload(payload: SessionPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): SessionPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const [encoded, sig] = parts;
    const expectedSig = crypto
      .createHmac("sha256", AUTH_SECRET)
      .update(encoded)
      .digest("base64url");
    if (
      sig.length !== expectedSig.length ||
      !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))
    ) {
      return null;
    }
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!payload || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export function validateAdminCredentials(
  email: string,
  password: string
): boolean {
  return (
    email.trim().toLowerCase() === DEFAULT_EMAIL.trim().toLowerCase() &&
    password === DEFAULT_PASSWORD
  );
}

export async function createAdminSession(
  email: string,
  isSecure = false
): Promise<string> {
  const token = signPayload({
    email,
    role: "admin",
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  });
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecure,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return token;
}

export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function requireAdmin(): Promise<SessionPayload> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}
