import {ClassPage,classMetadata,classGuideParams,type ClassPageProps} from "@/components/ClassPages";
export const dynamicParams=false;
export function generateStaticParams(){return classGuideParams()}
export function generateMetadata(props:ClassPageProps){return classMetadata("de",props)}
export default function Page(props:ClassPageProps){return <ClassPage locale="de" {...props}/>}
