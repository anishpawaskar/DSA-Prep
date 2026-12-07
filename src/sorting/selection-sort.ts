function selectionSort(nums: number[]): number[] {
  for (let i = 0; i < nums.length - 1; i++) {
    let minIndex = i;

    for (let j = i + 1; j <= nums.length - 1; j++) {
      const compareNum = nums[j]!;

      if (compareNum < nums[minIndex]!) {
        minIndex = j;
      }
    }

    [nums[i], nums[minIndex]] = [nums[minIndex]!, nums[i]!];
  }

  return nums;
}

console.log(selectionSort([7, 4, 1, 5, 3]));
console.log(selectionSort([5, 4, 4, 1, 1]));
