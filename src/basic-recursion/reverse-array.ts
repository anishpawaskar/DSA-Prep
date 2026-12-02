function reverseArray(nums: number[]): number[] {
  if (nums.length === 0) return [];
  const curr = nums[0]!;

  return [...reverseArray(nums.slice(1)), curr];
}

console.log(reverseArray([1, 2, 3, 4, 5]));
console.log(reverseArray([5, 4, 3, 2, 1]));
