import test from "node:test";
import assert from "node:assert/strict";
import { calculateCompanyTax } from "../src/lib/company-tax.ts";
test("standard corporate rates", () => {
 assert.equal(calculateCompanyTax(0,"standard"),0);
 assert.equal(calculateCompanyTax(350000,"standard"),94500);
});
test("SBC brackets and boundaries", () => {
 for (const [income, expected] of [[0,0],[99000,0],[99001,0.07],[350000,17570],[365000,18620],[365001,18620.21],[550000,57470],[550001,57470.27],[1000000,178970]]) assert.equal(calculateCompanyTax(income,"sbc"),expected);
});
test("invalid inputs rejected", () => {
 for(const input of [NaN,Infinity,-1]) assert.throws(()=>calculateCompanyTax(input,"standard"),RangeError);
 assert.throws(()=>calculateCompanyTax(1,"other"),RangeError);
});
