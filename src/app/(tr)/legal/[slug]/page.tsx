import {notFound} from "next/navigation";
import {LegalPage} from "@/components/LegalPage";
import {isLegalSlug,legalDocuments,legalSlugs} from "@/lib/legal-documents";
import {pathMetadata} from "@/lib/route-metadata";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return legalSlugs.map(slug=>({slug}))}
export async function generateMetadata({params}:Props){const {slug}=await params;if(!isLegalSlug(slug))notFound();return {...pathMetadata("tr","/legal/"+slug),title:legalDocuments.tr[slug][0],robots:{index:false,follow:true}}}
export default async function Page({params}:Props){const {slug}=await params;if(!isLegalSlug(slug))notFound();return <LegalPage locale="tr" slug={slug}/>}
