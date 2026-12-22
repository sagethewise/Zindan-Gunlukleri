import {pathMetadata} from "@/lib/route-metadata";
import CharacterAccountLogin from "@/components/CharacterAccountLogin";
export const metadata={...pathMetadata("tr","/character-account"),robots:{index:false,follow:false}};
export default async function Page({searchParams}:{searchParams:Promise<{lang?:string;return?:string}>}){
 const p=await searchParams,locale=p.lang==="tr"?"tr":p.lang==="de"?"de":"en";
 return <main className="mx-auto max-w-xl px-4 py-12"><CharacterAccountLogin locale={locale} everpath={p.return==="everpath"}/></main>
}
