function twoSum(nums, target) {
  // новий масив/хеш key, value
  const numsMap = new Map();
  for (const [index, num] of nums.entries()) {
    // що шукати
    const sample = target - num;
    // якщо в хешу є key == sample => виходимо
    if (numsMap.has(sample)) return [numsMap.get(sample), index];
    // якщо ні - додаємо в map хеш пару (key, value => num, index)
    numsMap.set(num, index);
  }
  //
  // bruteforce
  //
  //   let array = [];
  //   for (let a = 0; a < nums.length - 1; a++) {
  //     for (let b = a + 1; b < nums.length; b++) {
  //       if (nums[a] + nums[b] == target) array.push(a, b);
  //     }
  //   }
  //   return array;
  //
}

console.log(twoSum([1, 3, 9, 2, 6, 8], 11)); // [2, 3]
// console.log(twoSum([3, 2, 4], 6)); // [1, 2]
// console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
// console.log(twoSum([3, 3], 6)); // [0, 1];

console.log(twoSum([3, 2, 3], 6)); // [0, 2]
// console.log(twoSum([2, 3, 3], 6)); // [1, 2]

// console.log(twoSum([3, 7, 11, 15], 9)); // undef
console.log(twoSum([3, 2], 6)); // undef
