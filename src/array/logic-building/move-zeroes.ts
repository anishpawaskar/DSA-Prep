function moveZeroes(nums: number[]): number[] {
  const temp = [];
  let append = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i]! !== 0) {
      temp.push(nums[i]!);
    } else {
      append++;
    }
  }

  for (let i = 0; i < append; i++) {
    temp.push(0);
  }

  nums = temp;

  return nums;
}

// TODO: try to find other approach without creating new array

console.log(moveZeroes([0, 1, 4, 0, 5, 2]));
console.log(moveZeroes([0, 0, 0, 1, 3, -2]));
console.log(moveZeroes([0, 20, 0, -20, 0, 20]));
