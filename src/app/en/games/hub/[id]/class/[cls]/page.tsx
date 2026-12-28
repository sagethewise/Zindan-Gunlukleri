import {ClassPage,classMetadata,classParams,type ClassPageProps} from "@/components/ClassPages";
export const dynamicParams=false;
export function generateStaticParams(){return classParams()}
export function generateMetadata(props:ClassPageProps){return classMetadata("en",props)}
export default function Page(props:ClassPageProps){return <ClassPage locale="en" {...props}/>}
