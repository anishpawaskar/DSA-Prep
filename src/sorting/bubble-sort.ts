function bubbleSort(nums: number[]): number[] {
  for (let i = 0; i < nums.length; i++) {
    for (let j = 1; j < nums.length - i; j++) {
      const left = nums[j - 1]!;
      const right = nums[j]!;

      if (left > right) {
        nums[j - 1] = right;
        nums[j] = left;
      }
    }
  }

  return nums;
}

console.log(bubbleSort([7, 4, 1, 5, 3]));
console.log(bubbleSort([5, 4, 4, 1, 1]));
console.log(bubbleSort([3, 2, 3, 4, 5]));
