import ForgeDatabase from "./ForgeDatabase";
import ReconciliationCoverage from "./ReconciliationCoverage";
import catalog from "../../../content/forge/public-catalog.json";
import {parsePublicCatalog} from "@/lib/forge-catalog";
import {previewEnabled} from "@/lib/forge-preview-catalog";
import {loadPreviewReferences} from "@/lib/forge-preview-loader";
import type {Locale} from "@/lib/i18n";

export default async function ForgeDatabasePage({locale}:{locale:Locale}){
 const entries=parsePublicCatalog(catalog);
 if(!previewEnabled(process.env.VERCEL_ENV))return <ForgeDatabase locale={locale} entries={entries}/>;
 const {entries:references,unavailable}=await loadPreviewReferences();
 return <><div className="dd-shell pb-0"><ReconciliationCoverage locale={locale}/></div><ForgeDatabase locale={locale} entries={[...entries,...references]} previewUnavailable={unavailable}/></>;
}
