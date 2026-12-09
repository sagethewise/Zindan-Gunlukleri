import {notFound} from 'next/navigation';import {LegalPage} from '@/components/LegalPage';import {isLegalSlug,legalDocuments} from '@/lib/legal-documents';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!isLegalSlug(slug))notFound();return {title:legalDocuments.tr[slug][0],robots:{index:false,follow:true}}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!isLegalSlug(slug))notFound();return <LegalPage locale="tr" slug={slug}/>}
