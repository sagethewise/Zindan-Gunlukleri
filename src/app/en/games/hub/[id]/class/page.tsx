import {ClassPage,classMetadata,classIndexParams,type ClassPageProps} from "@/components/ClassPages";
export const dynamicParams=false;
export function generateStaticParams(){return classIndexParams()}
export function generateMetadata(props:ClassPageProps){return classMetadata("en",props)}
export default function Page(props:ClassPageProps){return <ClassPage locale="en" {...props}/>}
