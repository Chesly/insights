import { budgetEvents } from "../events";
export const dynamic = "force-static";
export function GET() {
 const esc=(s:string)=>s.replace(/\\/g,"\\\\").replace(/,/g,"\\,").replace(/;/g,"\\;").replace(/\n/g,"\\n");
 const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Chesly Insights//Budget Watch//EN","CALSCALE:GREGORIAN","X-WR-CALNAME:South Africa 2027 Budget Watch"];
 for(const e of budgetEvents){const day=e.date.replace(/-/g,"");const end=new Date(e.date+"T00:00:00Z");end.setUTCDate(end.getUTCDate()+1);const endDay=end.toISOString().slice(0,10).replace(/-/g,"");lines.push("BEGIN:VEVENT","UID:budget-"+day+"-"+e.title.toLowerCase().replace(/[^a-z]+/g,"-")+"@insights.chesly.tech","DTSTAMP:20261228T100000Z","DTSTART;VALUE=DATE:"+day,"DTEND;VALUE=DATE:"+endDay,"SUMMARY:"+esc(e.title),"DESCRIPTION:"+esc("Status: "+e.status+". Check official sources for changes."),"END:VEVENT");}
 lines.push("END:VCALENDAR");
 return new Response(lines.join("\r\n")+"\r\n",{headers:{"Content-Type":"text/calendar; charset=utf-8","Content-Disposition":"attachment; filename=\"south-africa-budget-2027.ics\""}});
}