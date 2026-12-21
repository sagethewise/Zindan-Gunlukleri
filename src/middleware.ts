import { NextRequest, NextResponse } from "next/server";
import { localeFromPath, localizedPath } from "@/lib/i18n";
// Exact legacy URLs reported by Search Console; never rewrite arbitrary numeric slugs.
const legacyPaths: Record<string,string> = {
  "/de/spiele/wow-forever-road-to-eternity-blackthorne-december-2026-4": "/de/spiele/wow-forever-road-to-eternity-blackthorne-december-2026",
  "/de/spiele-1": "/de/spiele",
  "/oyun/hub/world-of-warcraft-forever-3": "/oyun/hub/world-of-warcraft-forever",
  "/de/spiele/hub/world-of-warcraft-retail-3": "/de/spiele/hub/world-of-warcraft-retail",
  "/de/spiele/wow-forever-skinning-guide-4": "/de/spiele/wow-forever-skinning-guide",
  "/oyun/divinity-elemental-combat-character-creation-december-2026-3": "/oyun/divinity-elemental-combat-character-creation-december-2026",
};
export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if (Object.prototype.hasOwnProperty.call(legacyPaths,path)) {
    const url = req.nextUrl.clone();
    url.pathname = legacyPaths[path];
    return NextResponse.redirect(url, 301);
  }
  // Build Forge is temporarily unpublished on the public release branch.
  const forge = path.match(/^\/(?:build-firini|en\/build-forge|de\/build-schmiede|builds|d4)(?:\/|$)/i);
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
  const response=NextResponse.next({request:{headers}});
  if(/^\/(?:en\/|de\/)?(?:login|admin|auth|giris|character-account)(?:\/|$)/i.test(path)){
    response.headers.set("X-Robots-Tag","noindex, nofollow");
    response.headers.set("Cache-Control","private, no-store");
  }
  return response;
}
export const config = { matcher: ["/build-firini/:path*", "/en/build-forge/:path*", "/de/build-schmiede/:path*", "/((?!api|_next/static|_next/image|favicon.ico|images/|.*\\..*).*)"] };
