import ForgePlanner from "./ForgePlanner";
import {loadPreviewReferences} from "@/lib/forge-preview-loader";
import {previewEnabled} from "@/lib/forge-preview-catalog";
import type {Locale} from "@/lib/i18n";
export default async function ForgePlannerPage({locale}:{locale:Locale}){
 if(!previewEnabled(process.env.VERCEL_ENV))return <ForgePlanner locale={locale}/>;
 const {entries,unavailable}=await loadPreviewReferences(["item","aspect","skill","paragon_board","glyph","rune"]);
 return <ForgePlanner locale={locale} references={entries} referencePreview referenceUnavailable={unavailable}/>;
}
