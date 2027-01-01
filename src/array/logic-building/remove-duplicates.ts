function removeDuplicates(nums: number[]): number {
  const uniqueElements: number[] = [];

  for (let i = 0; i < nums.length; i++) {
    if (!uniqueElements.includes(nums[i]!)) {
      uniqueElements.push(nums[i]!);
    }
  }

  for (let i = 0; i < uniqueElements.length; i++) {
    nums[i] = uniqueElements[i]!;
  }

  return uniqueElements.length;
}

console.log(removeDuplicates([0, 0, 3, 3, 5, 6]));
