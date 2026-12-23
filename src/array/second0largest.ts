function findSecondLargest(nums: number[]): number {
  let firstLargest = -1;
  let secondLargest = -1;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i]! > firstLargest) {
      secondLargest = firstLargest;
      firstLargest = nums[i]!;
    } else if (nums[i]! > secondLargest && nums[i]! < firstLargest) {
      secondLargest = nums[i]!;
    }
  }

  return secondLargest;
}

console.log(findSecondLargest([8, 8, 7, 6, 5]));
console.log(findSecondLargest([10, 10, 10, 10, 10]));
console.log(findSecondLargest([7, 7, 2, 2, 10, 10, 10]));
