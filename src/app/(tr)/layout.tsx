import type {ReactNode} from "react";
import SiteLayout from "@/components/SiteLayout";
import {layoutMetadata} from "@/lib/route-metadata";
export const metadata=layoutMetadata("tr");
export default function Layout({children}:{children:ReactNode}){return <SiteLayout locale="tr">{children}</SiteLayout>}
