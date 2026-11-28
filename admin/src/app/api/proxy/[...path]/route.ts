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

async function proxyRequest(
  request: NextRequest,
  context: { params: { path: string[] } }
) {
  const token = request.cookies.get("admin_token")?.value;
  if (!token) {
    return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
  }

  const targetPath = context.params.path.join("/");
  const search = request.nextUrl.search;
  const targetUrl = `${BACKEND_URL}/api/${targetPath}${search}`;

  const headers = new Headers();
  headers.set("Authorization", `Bearer ${token}`);

  const contentType = request.headers.get("content-type") || "";
  let body: BodyInit | undefined;

  if (request.method !== "GET" && request.method !== "HEAD") {
    if (contentType.includes("multipart/form-data")) {
      body = await request.arrayBuffer();
      headers.set("Content-Type", contentType);
    } else if (contentType.includes("application/json")) {
      body = await request.text();
      headers.set("Content-Type", "application/json");
    }
  }

  try {
    const res = await fetch(targetUrl, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
    });

    if (res.status === 204) {
      return new NextResponse(null, { status: 204 });
    }

    const resText = await res.text();
    const resContentType = res.headers.get("content-type") || "application/json";

    if (res.status === 401) {
      const unauth = NextResponse.json(
        resText ? JSON.parse(resText) : { detail: "Session expired" },
        { status: 401 }
      );
      unauth.cookies.set("admin_token", "", { path: "/", maxAge: 0 });
      return unauth;
    }

    return new NextResponse(resText, {
      status: res.status,
      headers: { "Content-Type": resContentType },
    });
  } catch {
    return NextResponse.json(
      { detail: "Failed to reach backend API" },
      { status: 502 }
    );
  }
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
