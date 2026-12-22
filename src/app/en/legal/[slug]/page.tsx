import {notFound} from "next/navigation";
import {LegalPage} from "@/components/LegalPage";
import {isLegalSlug,legalDocuments,legalSlugs} from "@/lib/legal-documents";
import {pathMetadata} from "@/lib/route-metadata";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return legalSlugs.map(slug=>({slug}))}
export async function generateMetadata({params}:Props){const {slug}=await params;if(!isLegalSlug(slug))notFound();return {...pathMetadata("en","/en/legal/"+slug),title:legalDocuments.en[slug][0],robots:{index:false,follow:true}}}
export default async function Page({params}:Props){const {slug}=await params;if(!isLegalSlug(slug))notFound();return <LegalPage locale="en" slug={slug}/>}
