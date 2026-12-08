"use client";
import { useEffect } from "react";
import { trackAnalytics } from "@/lib/analytics-events";
export default function ProductAnalytics({id,name,price}:{id:string;name:string;price:number}) {
  useEffect(() => {
    let sent = false;
    const send = () => { if (!sent) sent = trackAnalytics("view_item",{currency:"ZAR",value:price,items:[{item_id:id,item_name:name,price,quantity:1}]}); };
    send();
    window.addEventListener("ct-consent-granted",send);
    return () => window.removeEventListener("ct-consent-granted",send);
  },[id,name,price]);
  return null;
}
