// All editorial events use the existing consent-gated GA4 instance.
type Value=string|number|boolean;
type GAWindow=Window & {gtag?:(...args:unknown[])=>void;__ddGAConfigured?:boolean;__ddAnalyticsAllowed?:boolean};
const recent=new Map<string,number>();
export function trackEditorial(event:string,params:Record<string,Value>={},dedupMs=0){
 if(typeof window==="undefined")return;
 const w=window as GAWindow;
 if(!w.__ddAnalyticsAllowed||!w.__ddGAConfigured||!w.gtag)return;
 const key=event+":"+JSON.stringify(params);
 const now=Date.now();
 if(dedupMs){const last=recent.get(key);if(last!==undefined&&now-last<dedupMs)return;recent.set(key,now);if(recent.size>300)recent.delete(recent.keys().next().value!);}
 const language=document.documentElement.lang||"tr";
 w.gtag("event",event,{site_language:language,page_path:location.pathname,...params,send_to:"G-KTBX5CLFVR"});
}
