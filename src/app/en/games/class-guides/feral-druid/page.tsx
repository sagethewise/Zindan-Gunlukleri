import {notFound} from "next/navigation";
import ClassGuidePilot from "@/components/ClassGuidePilot";
export const dynamic="force-dynamic";
export const metadata={title:"WoW Forever Feral Druid | Guide Pilot",robots:{index:false,follow:false}};
export default function Page(){if(process.env.VERCEL_ENV!=="preview"||process.env.VERCEL_GIT_COMMIT_REF!=="feature/forever-class-guide-pilot")notFound();return <ClassGuidePilot locale="en"/>;}
