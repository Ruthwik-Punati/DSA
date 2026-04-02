// function removeDuplicates(arr) {
//   let result = [];
//   let i = 0;
//   while (i < arr.length) {
//     if (!result.includes(arr[i])) {
//       result.push(arr[i]);
//     }

//     i++;
//   }

//   console.log(result);
// }

// removeDuplicates([1, 2, 3, 4, 5, 5, 5, 6, 6, 6, 7]);

// function removeDuplicatesForSorted(nums) {
//   let i = 0;

//   for (let j = 1; j < nums.length; j++) {
//     if (nums[i] !== nums[j]) {
//       i++;

//       nums[i] = nums[j];
//     }
//   }

//   console.log(nums);
// }

// removeDuplicatesForSorted([1, 2, 3, 4, 5, 5, 5, 6, 6, 6, 7]);

// function maxSubarray(arr) {
//   let sum = -Infinity;
//   let subArr = [];
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < arr.length; j++) {
//       let sub = arr.slice(i, j + 1);
//       let subarrSum = sub.reduce((acc, el) => acc + el, 0);
//       if (subarrSum > sum) {
//         sum = subarrSum;
//         subArr = sub;
//       }
//     }
//   }
//   console.log(sum, subArr);
// }

// maxSubarray([1, -8, 3, 4, 5, 6, 7]);

// function twoSum(arr, target) {
//   const map = {};

//   for (let i = 0; i < arr.length; i++) {
//     const complement = target - arr[i];

//     if (map[complement] !== undefined) {
//       return [map[complement], arr[i]];
//     }

//     map[arr[i]] = arr[i];
//   }
// }

// console.log(twoSum([1, 2, 3, 4, 5, 6], 7));

// const height = [1, 8, 6, 2, 5, 4, 8, 3, 7];
function maxArea(height) {
  let left = 0;
  let right = height.length - 1;

  let maxWater = 0;

  while (right > left) {
    let h = Math.min(height[left], height[right]);
    let w = right - left;
    let a = h * w;

    maxWater = Math.max(a, maxWater);

    if (height[left] > height[right]) {
      right--;
    } else {
      left++;
    }
  }

  return maxWater;
}

const prices = [7, 1, 5, 3, 6, 4];

// Greedy Algorithm
function maxProfit(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;

  for (let i = 0; i < prices.length; i++) {
    if (prices[i] < minPrice) {
      minPrice = prices[i];
    } else {
      maxProfit = Math.max(prices[i] - minPrice, maxProfit);
    }
  }

  return maxProfit;
}

// left right
function productOfArrExpectSelf(nums) {
  const result = new Array(nums.length).fill(1);

  let suffix = 1;

  for (let i = 0; i < nums.length; i++) {
    result[i] = suffix;

    suffix *= nums[i];
  }

  let prefix = 1;

  for (let j = nums.length - 1; j >= 0; j--) {
    result[j] *= prefix;

    prefix *= nums[j];
  }

  return result;
}

// console.log(productOfArrExpectSelf([1, 2, 3, 4]));

function mergeIntervals(intervals) {
  const result = [];
  for (let i = 0; i < intervals.length; i++) {
    if (i !== 0 && result.at(-1)[1] >= intervals[i][0]) {
      result[result.length - 1] = [result.at(-1)[0], intervals[i][1]];
    } else {
      result.push(intervals[i]);
    }
  }

  return result;
}

// console.log(
//   mergeIntervals([
//     [1, 3],
//     [2, 6],
//     [8, 10],
//     [15, 18],
//   ]),
// );

function missingNumber(nums) {
  const n = nums.length;
  const start = Math.min(...nums);
  const end = start + n;
  const expected = (end * (end + 1)) / 2 - (start * (start - 1)) / 2;

  const actual = nums.reduce((acc, el) => acc + el, 0);

  return expected - actual;
}

// console.log(missingNumber([5, 7, 8]));

function findDisappearedNumbers(nums) {
  for (let i = 0; i < nums.length; i++) {
    const index = Math.abs(nums[i]) - 1;

    if (nums[index] > 0) nums[index] = -nums[index];
  }

  const result = [];

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > 0) {
      result.push(i + 1);
    }
  }

  return result;
}

// console.log(findDisappearedNumbers([4, 4, 3, 2, 7, 8, 2, 3, 1]));

function validPalindrome(str) {
  const a = str.toLowerCase().replace(/[^a-z0-9]/g, "");

  const b = a.split("").reverse().join("");

  return a === b;
}

// console.log(validPalindrome("A man, a plan, a canal: Panama"));

function validAnagram(s, t) {
  if (s.length !== t.length) return false;

  const map = {};

  const sArr = s.split("");

  for (let i = 0; i < sArr.length; i++) {
    const char = sArr[i];
    map[char] = (map[char] || 0) + 1;
  }

  const tArr = t.split("");
  for (let i = 0; i < tArr.length; i++) {
    const char = tArr[i];
    if (!map[char]) return false;

    map[char]--;
  }

  return true;
}

// console.log(validAnagram("abcd", "dcba"));

// Expand from middle for each el
function longestPolindrome(str) {
  function expand(left, right) {
    while (left >= 0 && right < str.length && str[left] === str[right]) {
      left--;
      right++;
    }

    return right - left - 1;
  }

  let start = 0;
  let end = 0;

  for (let i = 0; i < str.length; i++) {
    const len1 = expand(i, i);
    const len2 = expand(i, i + 1);

    const maxLength = Math.max(len1, len2);

    if (maxLength > end - start) {
      start = i - (maxLength - 1) / 2;
      end = i + maxLength / 2;
    }
  }

  return str.substring(start, end + 1);
}

// console.log(longestPolindrome("caababa"));

// hash map
function groupAnagrams(arr) {
  const map = {};
  for (let i = 0; i < arr.length; i++) {
    const key = arr[i].split("").sort().join("");
    if (!map[key]) {
      map[key] = [];
    }

    map[key].push(arr[i]);
  }

  return Object.values(map);
}

// console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));

function reverseStr(str, k) {
  const s = str.split("");
  for (let i = 0; i < s.length; i = i + 2 * k) {
    let left = i;
    let right = Math.min(i + k - 1, s.length - 1);
    console.log(left, right);
    while (left < right) {
      [s[left], s[right]] = [s[right], s[left]];

      left++;
      right--;
    }
  }

  return s.join("");
}

// Vertical scanning
function longestCommonPrefix(strs) {
  for (let i = 0; i < strs[0].length; i++) {
    for (let j = 1; j < strs.length; j++) {
      if (strs[0][i] !== strs[j][i]) {
        return strs[0].substring(0, i);
      }
    }
  }

  return strs[0];
}

// console.log(longestCommonPrefix(["flower", "flow", "floght"]));

// Frequency / Odd-Even Tracking
function canPermutePalindrome(str) {
  const set = new Set();

  for (char of str) {
    if (set.has(char)) {
      set.delete(char);
    } else {
      set.add(char);
    }
  }

  return set.size <= 1;
}

// console.log(canPermutePalindrome("abcba"));

function lengthOfLongestSubstring(str) {
  let max = "";

  let start = 0;

  let map = {};

  for (let end = start; end < str.length; end++) {
    const char = str[end];

    console.log(start, end, char, map);

    const mapChar = map[char];
    if (!mapChar) {
      map[char] = end;
    }

    if (mapChar || end === str.length - 1) {
      const sub = str.substring(start, end + (end === str.length - 1 ? 1 : 0));
      if (max.length < sub.length) {
        max = sub;
      }

      start = map[char] + 1;
      end = start - 1;
      map = {};
    }
  }

  return max;
}

function lengthOfLongestSubstringWithMap(str) {
  const map = new Map();

  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < str.length; right++) {
    if (map.has(str[right])) {
      left = Math.max(map.get(str[right]) + 1, left);
    }
    map.set(str[right], right);
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

// console.log(lengthOfLongestSubstringWithMap("abcdeffabcdefgh"));

function fabinocci(n) {
  const result = [];
  for (i = 0; i < n; i++) {
    const sum = result.reduce((acc, el) => acc + el, 0);
    result.push(sum || i);
  }
  return result;
}

// console.log(fabinocci(10));

function createArray(start, end) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

// console.log(createArray(3, 9));

function isPalindrome(str, left = 0, right = str.length - 1) {
  if (left >= right) return true;
  if (str[left] !== str[right]) return false;

  return isPalindrome(str, left + 1, right - 1);
}

// console.log(isPalindrome("ababa"));

// search for index of target in a sorted arr
function binarySearch(arr, t) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] === t) return mid;

    if (arr[mid] < t) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}

// console.log(binarySearch([1, 3, 6, 8, 11, 10, 24, 32, 47], 47));

// Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
// Output: [1,2,2,3,5,6]

var merge = function (nums1, m, nums2, n) {
  let result = [];

  let i = 0;
  let j = 0;
  while (result.length !== m + n) {
    if (i > m - 1) {
      result = result.concat(nums2.slice(j, m + n - result.length));

      break;
    }
    if (j > nums2.length - 1) {
      result = result.concat(nums1.slice(i, m + n - result.length));
    }
    if (nums1[i] < nums2[j]) {
      result.push(nums1[i]);

      i++;
    } else {
      result.push(nums2[j]);
      j++;
    }
  }

  nums1 = result;
  return nums1;
};

// console.log(merge([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3));

// Input: nums = [0,1,2,2,3,0,4,2], val = 2
// Output: 5, nums = [0,1,4,0,3,_,_,_]

var removeElement = function (nums, val) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === val) {
      nums.splice(i, 1);
      i--;
    }
  }

  return nums;
};

// console.log(removeElement([0, 1, 2, 2, 3, 0, 4, 2], 2));

var removeDuplicates = function (nums) {
  for (let i = 0; i < nums.length; i++) {
    if (nums.slice(0, i).includes(nums[i])) {
      nums.splice(i, 1);
      i--;
    }
  }

  return nums.length;
};

var removeDuplicates2 = function (nums) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === nums[i - 2]) {
      nums.splice(i, 1);
      i--;
    }
  }

  return nums;
};

// console.log(removeDuplicates2([1, 1, 1, 2, 2, 3]));

const rotate = function (nums, k) {
  const cut = k % nums.length;
  nums.unshift(...nums.splice(nums.length - cut));

  return nums;
};

// console.log(rotate([1, 2], 7));

// On each day, you may decide to buy and/or sell the stock. You can only hold at most one share of the stock at any time. However, you can sell and buy the stock multiple times on the same day, ensuring you never hold more than one share of the stock.
var maxProfit = function (prices) {
  let profit = 0;

  for (let i = 0; i < prices.length; i++) {
    if (prices[i - 1] < prices[i]) {
      profit += prices[i] - prices[i - 1];
    }
  }

  return profit;
};

var canJump = function (nums) {
  let j = nums[0];
  let i = 0;
  while (j > 0 && i !== nums.length - 1) {
    j--;

    if (j < nums[i]) j = nums[i];
    if (j) i++;
  }

  return i === nums.length - 1;
};

// console.log(canJump([3, 2, 1, 0, 4]));

// Input: nums = [2,3,1,1,4]
// Output: 2

// greedy
var jump = function (nums) {
  let jumps = 0;
  let farthest = 0;
  let currentEnd = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    console.log(i);
    farthest = Math.max(farthest, i + nums[i]);

    if (currentEnd === i) {
      jumps++;
      currentEnd = farthest;
    }
  }

  return jumps;
};

// console.log(jump([2, 3, 1, 1, 4]));

var hIndex = function (citations) {
  let max = 0;

  const sortedC = citations.sort((a, b) => a - b);

  const n = sortedC.length;
  for (let i = 0; i < sortedC.length; i++) {
    if (citations[i] >= n - i) {
      return n - i;
    }
  }

  return 0;
};

// console.log(hIndex([3, 0, 6, 1, 5]));

var lengthOfLongestSubstring = function (s) {
  const map = {};
  let start = 0;
  let max = "";

  for (let end = 0; end <= s.length; end++) {
    const sub = s.substring(start, end);
    console.log(sub);
    if (sub.length > max.length) {
      max = sub;
    }

    if (map[s[end]] >= start) {
      start = map[s[end]] + 1;
    }

    map[s[end]] = end;
  }

  return max.length;
};

// console.log(lengthOfLongestSubstring(" "));
