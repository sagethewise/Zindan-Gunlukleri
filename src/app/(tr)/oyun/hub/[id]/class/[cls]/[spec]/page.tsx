import ClassGuidePage,{classGuideMetadata,classGuideParams,type ClassGuideProps} from "@/components/ClassGuidePage";
export const dynamicParams=false;
export function generateStaticParams(){return classGuideParams()}
export async function generateMetadata({params}:ClassGuideProps){const {id,cls,spec}=await params;return classGuideMetadata("tr",id,cls,spec)}
export default async function Page({params}:ClassGuideProps){const {id,cls,spec}=await params;return <ClassGuidePage locale="tr" id={id} cls={cls} slug={spec}/>}
