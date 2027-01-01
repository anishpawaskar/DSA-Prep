function missingNumber(nums: number[]) {
  const n = nums.length;
  const sumOfNaturalNums = (n * (n + 1)) / 2;
  let sum = 0;

  for (const num of nums) {
    sum += num;
  }

  return sumOfNaturalNums - sum;
}

console.log(missingNumber([0, 1, 2, 3, 4]));
console.log(missingNumber([0, 1, 2, 4, 5, 6]));
console.log(missingNumber([1, 3, 6, 4, 2, 5]));
