import { NextResponse, type NextRequest } from "next/server";

// Localized pages are read-only. All booking enquiries go directly to WhatsApp.
export function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new NextResponse(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  return NextResponse.next();
}

export const config = { matcher: ["/ru/:path*", "/en/:path*", "/ky/:path*"] };
