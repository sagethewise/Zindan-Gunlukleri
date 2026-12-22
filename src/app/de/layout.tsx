import type {ReactNode} from "react";
import SiteLayout from "@/components/SiteLayout";
import {layoutMetadata} from "@/lib/route-metadata";
export const metadata=layoutMetadata("de");
export default function Layout({children}:{children:ReactNode}){return <SiteLayout locale="de">{children}</SiteLayout>}
