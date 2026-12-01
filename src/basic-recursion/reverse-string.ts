function reverseString(s: string[]): string[] {
  if (s.length === 0) return [];
  const curr = s[0]!;

  return [...reverseString(s.slice(1)), curr];
}

console.log(reverseString(["a", "b", "c"]));
console.log(reverseString(["h", "e", "l", "l", "o"]));
