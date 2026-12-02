function checkPrime(num: number, divisor: number = 2): boolean {
  if (num <= 1) return false;

  if (divisor * divisor > num) return true;

  if (num % divisor === 0) return false;

  return checkPrime(num, divisor + 1);
}

console.log(checkPrime(5));
console.log(checkPrime(15));
