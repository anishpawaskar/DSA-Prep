function rotateArray(nums: number[], k: number): number[] {
  for (let i = 0; i < k; i++) {
    const firstElement = nums[0]!;

    for (let j = 0; j < nums.length - 1; j++) {
      nums[j] = nums[j + 1]!;
    }

    nums[nums.length - 1] = firstElement;
  }

  return nums;
}

console.log(rotateArray([1, 2, 3, 4, 5, 6], 2));
console.log(rotateArray([3, 4, 1, 5, 3, -5], 8));
console.log(rotateArray([1, 2, 3, 4, 5], 4));
