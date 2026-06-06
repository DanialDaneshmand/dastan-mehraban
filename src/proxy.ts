import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function proxy(request: NextRequest) {

  // if (true) return NextResponse.redirect(new URL("/forget-password", request.url));
}

export const config = {
  matcher: ["/aid-panel/:path*"],
};
