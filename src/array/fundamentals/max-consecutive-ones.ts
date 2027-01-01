function findMaxConsecutiveOnes(nums: number[]): number {
  let count = 0;
  let maxCount = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i]! === 0) {
      count = 0;
    } else {
      count++;
      if (count > maxCount) {
        maxCount = count;
      }
    }
  }

  return maxCount;
}

console.log(findMaxConsecutiveOnes([1, 1, 0, 0, 1, 1, 1, 0]));
console.log(findMaxConsecutiveOnes([0, 0, 0, 0, 0, 0, 0, 0]));
console.log(findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1]));
