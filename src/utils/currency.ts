export const convertCurrency = (amount: number, from: string, to: string, rate: number) => {
  if (from === to) return amount;
  return amount * rate;
};