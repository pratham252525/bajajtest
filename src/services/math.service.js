export const fibonacciSeries = (n) => {
  if (!Number.isInteger(n) || n < 0) throw new Error("Invalid fibonacci input");

  const result = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    result.push(a);
    [a, b] = [b, a + b];
  }
  return result;
};

export const primeNumbers = (arr) => {
  return arr.filter(num => {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++)
      if (num % i === 0) return false;
    return true;
  });
};

const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);

export const hcfValue = (arr) =>
  arr.reduce((a, b) => gcd(a, b));

export const lcmValue = (arr) =>
  arr.reduce((a, b) => (a * b) / gcd(a, b));
