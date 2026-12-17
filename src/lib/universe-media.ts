import data from "./universe-media-manifest.json";
type Portrait={path:string;protected?:boolean};
const registry:Record<string,Record<string,Portrait>>=data;
const storage="https://sabqnocmojsvqchufplj.supabase.co/storage/v1/object/public/universes/";
function url(path:string){return storage+path.split("/").map(encodeURIComponent).join("/")}
export function portraitFor(world:string,slug:string){const item=registry[world]?.[slug];return item&&!item.protected?url(item.path):undefined}
export function protectedPortraitFor(world:string,slug:string){const item=registry[world]?.[slug];return item?.protected?url(item.path):undefined}
