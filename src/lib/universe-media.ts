import data from "./universe-media-manifest.json";
type Portrait={path:string;protected?:boolean;before?:string};
const registry:Record<string,Record<string,Portrait>>=data;
const storage="https://sabqnocmojsvqchufplj.supabase.co/storage/v1/object/public/universes/";
export function storageImageUrl(path:string){return storage+path.split("/").map(encodeURIComponent).join("/")}
export function portraitFor(world:string,slug:string){const item=registry[world]?.[slug];return item?.before?storageImageUrl(item.before):item&&!item.protected?storageImageUrl(item.path):undefined}
export function protectedPortraitFor(world:string,slug:string){const item=registry[world]?.[slug];return item?.protected?storageImageUrl(item.path)+(world==="black-clover"&&slug==="character-asta"?"?v=20261217-211102":""):undefined}
