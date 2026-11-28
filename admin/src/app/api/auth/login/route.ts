import { NextRequest, NextResponse } from "next/server";

function normalizeBaseUrl(raw: string | undefined): string {
  const trimmed = (raw || "").trim().replace(/\/$/, "");
  if (!trimmed) return "http://localhost:8000";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (
    trimmed.startsWith("localhost") ||
    trimmed.startsWith("127.0.0.1") ||
    trimmed.endsWith(".sslip.io")
  ) {
    return `http://${trimmed}`;
  }
  return `https://${trimmed}`;
}

const BACKEND_URL = normalizeBaseUrl(
  process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_API_URL
);

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.json();
    // Sanitise: trim whitespace that browser autocomplete can inject
    const body = {
      ...rawBody,
      username: typeof rawBody.username === "string" ? rawBody.username.trim() : rawBody.username,
    };
    const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(
        { detail: data.detail || "Invalid credentials" },
        { status: res.status }
      );
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set("admin_token", data.access_token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24, // 24 hours
    });
    return response;
  } catch {
    return NextResponse.json(
      { detail: "Unable to connect to authentication server" },
      { status: 502 }
    );
  }
}
