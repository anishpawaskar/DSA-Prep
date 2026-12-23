function rotateArrayByOne(nums: number[]): number[] {
  const first = nums[0]!;

  for (let i = 0; i < nums.length - 1; i++) {
    nums[i] = nums[i + 1]!;
  }

  nums[nums.length - 1] = first;

  return nums;
}

console.log(rotateArrayByOne([1, 2, 3, 4, 5]));
console.log(rotateArrayByOne([-1, 0, 3, 6]));
console.log(rotateArrayByOne([7, 6, 5, 4]));
