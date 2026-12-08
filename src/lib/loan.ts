// Equal monthly instalments, nominal annual interest compounded monthly.
export function loanRepayment(principal: number, annualRate: number, months: number) {
  if (![principal, annualRate, months].every(Number.isFinite) || principal <= 0 || annualRate < 0 || annualRate > 100 || !Number.isInteger(months) || months < 1 || months > 600) return null;
  const r = annualRate / 1200;
  const monthly = r === 0 ? principal / months : principal * r / -Math.expm1(-months * Math.log1p(r));
  const total = monthly * months;
  return {monthly, total, interest: Math.max(0,total-principal)};
}
