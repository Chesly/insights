export function monthlySeller(v:number[],commissionShipping:boolean,paymentShipping:boolean) {
 const [orders,sale,cost,pack,courier,delivery,commission,payment,returns,overhead,target,other]=v;
 const revenue=sale+delivery;
 const fees=(sale+(commissionShipping?delivery:0))*commission/100+(sale+(paymentShipping?delivery:0))*payment/100;
 const variable=cost+pack+courier+fees+returns+other;
 const contribution=revenue-variable;
 const profit=orders*contribution-overhead;
 const needed=contribution>0?Math.ceil(overhead/contribution):overhead===0&&contribution===0?0:null;
 const goal=contribution>0?Math.ceil((overhead+target)/contribution):overhead===0&&target===0&&contribution===0?0:null;
 return {revenue,fees,variable,contribution,profit,needed,goal};
}
export function marketplaceSeller(cost:number,pack:number,v:number[],cs:boolean,ps:boolean){
 const [sale,delivery,c,p,...charges]=v;
 const rate=(c+p)/100;
 const dr=((cs?c:0)+(ps?p:0))/100;
 const fees=sale*rate+delivery*dr;
 const fixed=cost+pack+charges.reduce((a,b)=>a+b,0);
 return {profit:sale+delivery-fees-fixed,fees,fixed,min:rate<1?Math.max(0,(fixed-delivery*(1-dr))/(1-rate)):null};
}
