type Currency = "USD" | "EUR" | "UAH";
interface Value {
  amount: number;
  currency: Currency;
}
function convertCurrency({ amount, currency }: Value): void {
  console.log(`Converting ${amount} to ${currency}`);
}
convertCurrency({ amount: 50, currency: "EUR" });
