function findTarget(nums: number[], target: number): number {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === target) {
      return i;
    }
  }

  return -1;
}

console.log(findTarget([2, 3, 4, 5, 3], 3));
console.log(findTarget([2, -4, 4, 0, 10], 6));
