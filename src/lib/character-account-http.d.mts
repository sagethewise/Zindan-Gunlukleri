export const EVERPATH_ORIGIN:string;
export function allowedOrigin(req:Request,cross?:boolean):boolean;
export function accountHeaders(req:Request,cross?:boolean):Headers;
export function accountJson(req:Request,data:unknown,status?:number,cross?:boolean):Response;
export function boundedJson(req:Request,limit:number):Promise<Record<string,unknown>>;
