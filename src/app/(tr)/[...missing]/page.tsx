import {notFound} from "next/navigation";
// Unknown addresses keep the site layout. Dynamic, so crawler noise is never cached.
export const dynamic="force-dynamic";
export default function Page(){notFound()}
