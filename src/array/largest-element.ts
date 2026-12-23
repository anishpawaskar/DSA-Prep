function findLargestElement(nums: number[]): number {
  let largestElement = nums[0]!;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i]! > largestElement) {
      largestElement = nums[i]!;
    }
  }

  return largestElement;
}

console.log(findLargestElement([2, 5, 1, 9, 3]));
console.log(findLargestElement([-4, -1, -9, -2]));
