import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/service";
import { fulfillOrder } from "@/lib/orders";

// GET /api/checkout/verify?reference=xxx — called by the success page
// right after Paystack redirects back. Never trust the redirect alone —
// always re-confirm the transaction status directly with Paystack's API
// before marking anything paid or handing over a download token.
export async function GET(req: NextRequest) {
  const reference = req.nextUrl.searchParams.get("reference");
  if (!reference) return NextResponse.json({ error: "Missing reference" }, { status: 400 });

  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json({ error: "Payments aren't configured on this site." }, { status: 500 });
  }

  const supabase = createServiceClient();
  const { data: order } = await supabase.from("orders").select("status,id,amount,items").eq("paystack_reference", reference).single();
  if (!order) return NextResponse.json({ error: "Order not found." }, { status: 404 });

  if (order.status !== "paid") {
    const paystackRes = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: { Authorization: `Bearer ${secretKey}` },
    });
    const paystackJson = await paystackRes.json();
    const success = paystackRes.ok && paystackJson.status && paystackJson.data?.status === "success";

    if (!success) {
      await supabase.from("orders").update({ status: "failed" }).eq("paystack_reference", reference);
      return NextResponse.json({ status: "failed" });
    }
  }

  const result = await fulfillOrder(reference);
  if (result.status === "not_found") {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }
  const analytics = order.amount > 0 ? {
    transaction_id: order.id, value: Number(order.amount), currency: "ZAR",
    items: (Array.isArray(order.items) ? order.items : []).map((item: {productId:string;name:string;price:number}) => ({item_id:item.productId,item_name:item.name,price:item.price,quantity:1})),
  } : undefined;
  return NextResponse.json({...result, analytics});
}
