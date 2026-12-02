function palindromeCheck(s: string): boolean {
  if (s.length <= 1) {
    return true;
  }

  if (s[0] !== s[s.length - 1]) {
    return false;
  }

  return palindromeCheck(s.slice(1, -1));
}

console.log(palindromeCheck("hannah"));
console.group(palindromeCheck("aabbaA"));
