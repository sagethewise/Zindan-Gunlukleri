import { NextRequest, NextResponse } from "next/server";
import { localeFromPath, localizedPath } from "@/lib/i18n";
export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  // Build Forge is temporarily unpublished on the public release branch.
  const forge = path.match(/^\/(?:build-firini|en\/build-forge|de\/build-schmiede)(?:\/|$)/i);
  if (forge) {
    const locale = localeFromPath(path);
    const url = req.nextUrl.clone();
    url.pathname = localizedPath(locale, "games", "hub/diablo-iv");
    url.search = "";
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Cache-Control", "no-store");
    response.headers.set("X-Robots-Tag", "noindex");
    return response;
  }
  if (path === "/gundem" || path.startsWith("/gundem/")) {
    return new NextResponse("Bu bölüm yayından kaldırılmıştır.", {status:410, headers:{"Content-Type":"text/plain; charset=utf-8","X-Robots-Tag":"noindex"}});
  }
  const headers = new Headers(req.headers);
  headers.set("x-dd-locale", localeFromPath(path));
  headers.set("x-dd-path",path);
  return NextResponse.next({request:{headers}});
}
export const config = { matcher: ["/build-firini/:path*", "/en/build-forge/:path*", "/de/build-schmiede/:path*", "/((?!api|_next/static|_next/image|favicon.ico|images/|.*\\..*).*)"] };
