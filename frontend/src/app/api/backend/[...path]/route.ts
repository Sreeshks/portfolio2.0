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
  const joinedPath = context.params.path.join("/");
  const search = request.nextUrl.search || "";
  const targetUrl = `${BACKEND_URL}/api/${joinedPath}${search}`;

  const headers = new Headers();
  const contentType = request.headers.get("content-type");
  if (contentType) {
    headers.set("content-type", contentType);
  }

  const method = request.method;
  const hasBody = method !== "GET" && method !== "HEAD";
  const body = hasBody ? await request.arrayBuffer() : undefined;

  try {
    const upstream = await fetch(targetUrl, {
      method,
      headers,
      body,
      cache: "no-store",
    });

    const resHeaders = new Headers();
    const resContentType = upstream.headers.get("content-type");
    if (resContentType) {
      resHeaders.set("content-type", resContentType);
    }

    const resBuffer = await upstream.arrayBuffer();
    return new NextResponse(resBuffer, {
      status: upstream.status,
      headers: resHeaders,
    });
  } catch (err) {
    return NextResponse.json(
      {
        detail:
          err instanceof Error
            ? `Backend unreachable: ${err.message}`
            : "Backend unreachable",
      },
      { status: 502 }
    );
  }
}

export async function GET(
  req: NextRequest,
  ctx: { params: { path: string[] } }
) {
  return proxyRequest(req, ctx);
}

export async function POST(
  req: NextRequest,
  ctx: { params: { path: string[] } }
) {
  return proxyRequest(req, ctx);
}
