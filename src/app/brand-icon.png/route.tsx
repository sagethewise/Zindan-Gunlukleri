import { ImageResponse } from "next/og";
export const dynamic="force-static";
export function GET(){
 return new ImageResponse(<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144" viewBox="0 0 48 48"><rect width="48" height="48" rx="9" fill="#26382b"/><g fill="none" stroke="#d6b780" strokeWidth="2"><path d="M6 41V20C6 10 14 4 24 4s18 6 18 16v21H6Z"/><path d="M12 41V20c0-7 5-12 12-12s12 5 12 12v21"/><path d="m24 16 9 6-3 11H18l-3-11 9-6Zm-9 6 15 11m3-11L18 33m6-17v11m-9-5h18"/></g></svg>,{width:144,height:144,headers:{"Cache-Control":"public, max-age=86400, s-maxage=86400"}});
}
