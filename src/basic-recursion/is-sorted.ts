function isSorted(nums: number[]): boolean {
  function check(i: number): boolean {
    if (i >= nums.length - 1) {
      return true;
    }

    const currentNum = nums[i]!;
    const nextNum = nums[i + 1]!;

    if (currentNum > nextNum) {
      return false;
    }

    return check(i + 1);
  }

  return check(0);
}

console.log(isSorted([1, 2, 3, 4, 5]));
console.log(isSorted([1, 2, 1, 4, 5]));
