export interface ResellerInputs {
  units:number; orders:number; cost:number; price:number; sourcing:number;
  packaging:number; courier:number; shippingCharged:number; platform:number;
  payment:number; fixedFee:number; returns:number; overhead:number; target:number;
  platformOnShipping:boolean; paymentOnShipping?:boolean;
}
export function resellerProfit(x:ResellerInputs) {
  const values=[x.units,x.orders,x.cost,x.price,x.sourcing,x.packaging,x.courier,x.shippingCharged,x.platform,x.payment,x.fixedFee,x.returns,x.overhead,x.target];
  if(values.some(v=>!Number.isFinite(v)||v<0)||!Number.isInteger(x.units)||x.units<1||!Number.isInteger(x.orders)||x.orders<1||x.platform+x.payment>=100||x.target>=100) return null;
  const merchandise=x.units*x.price;
  const revenue=merchandise+x.shippingCharged;
  const feeRate=(x.platform+x.payment)/100;
  const shippingFeeRate=((x.paymentOnShipping!==false?x.payment:0)+(x.platformOnShipping?x.platform:0))/100;
  const stock=x.units*(x.cost+x.sourcing);
  const other=x.packaging+x.courier+x.fixedFee+x.returns;
  const fees=merchandise*feeRate+x.shippingCharged*shippingFeeRate;
  const contribution=revenue-stock-other-fees;
  const allocated=x.overhead/x.orders;
  const net=contribution-allocated;
  const required=stock+other+allocated;
  const shippingNet=x.shippingCharged*(1-shippingFeeRate);
  const breakEvenPrice=Math.max(0,(required-shippingNet)/(1-feeRate)/x.units);
  const targetRate=x.target/100;
  const targetPrice=1-feeRate-targetRate>0?Math.max(0,(required-shippingNet+targetRate*x.shippingCharged)/(1-feeRate-targetRate)/x.units):null;
  return {revenue,merchandise,stock,fees,other,contribution,net,margin:revenue>0?net/revenue*100:null,monthly:contribution*x.orders-x.overhead,monthlyRevenue:revenue*x.orders,breakEvenPrice,targetPrice,breakEvenOrders:contribution>0?Math.ceil(x.overhead/contribution):null,monthlyStock:stock*x.orders};
}
