function insertionSort(nums: number[]): number[] {
  for (let i = 1; i < nums.length; i++) {
    const key = nums[i]!;
    let j = i - 1;

    while (j >= 0 && nums[j]! > key) {
      nums[j + 1] = nums[j]!;
      j--;
    }

    nums[j + 1] = key;
  }

  return nums;
}

console.log(insertionSort([7, 4, 1, 3, 5]));
console.log(insertionSort([5, 4, 4, 1, 1]));
console.log(insertionSort([3, 2, 3, 4, 5]));
