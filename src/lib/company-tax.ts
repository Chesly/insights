// SARS 2026/27 rates for assessment years ending 1 April 2026–31 March 2027.
export type CompanyTaxRegime = "standard" | "sbc";
export function calculateCompanyTax(income: number, regime: CompanyTaxRegime): number {
  if (!Number.isFinite(income) || income < 0) throw new RangeError("Enter non-negative taxable income");
  let tax: number;
  if (regime === "standard") tax = income * 0.27;
  else if (regime !== "sbc") throw new RangeError("Choose a valid tax regime");
  else if (income <= 99000) tax = 0;
  else if (income <= 365000) tax = (income - 99000) * 0.07;
  else if (income <= 550000) tax = 18620 + (income - 365000) * 0.21;
  else tax = 57470 + (income - 550000) * 0.27;
  return Math.round((tax + Number.EPSILON) * 100) / 100;
}
