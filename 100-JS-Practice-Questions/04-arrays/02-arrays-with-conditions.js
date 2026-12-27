/*
=====================================================================
  SECTION 4: ARRAYS — Arrays with Conditions & Interview Classics (Q84 to Q91)
=====================================================================
  Topics covered:
  - Filtering elements into a new array with `if` inside a loop
  - Finding Maximum, Minimum, and Second Largest element
  - Linear Search (finding index of a target)
  - Removing falsy values, counting occurrences, removing duplicates
  - Checking if an array is sorted

  Run this file:
    node 100-JS-Practice-Questions/04-arrays/02-arrays-with-conditions.js
=====================================================================
*/

// ------------------------------------------------------------------
// Q84: Separate an array of numbers into two arrays: `evens` and `odds`.
// ------------------------------------------------------------------
{
  const numbers = [12, 7, 19, 24, 30, 5, 8];
  const evens = [];
  const odds = [];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      evens.push(numbers[i]);
    } else {
      odds.push(numbers[i]);
    }
  }

  console.log("Q84 (evens & odds):", { evens, odds });
}

// ------------------------------------------------------------------
// Q85: Find the MAXIMUM and MINIMUM numbers in an array without `Math.max/min`.
// ------------------------------------------------------------------
{
  const temps = [-4, 15, 32, -11, 27, 8];

  // IMPORTANT HABIT: Initialize max & min to `temps[0]`, NOT `0`!
  // If every number in the array were negative, starting at `0` would give wrong max `0`.
  let max = temps[0];
  let min = temps[0];

  for (let i = 1; i < temps.length; i++) {
    if (temps[i] > max) max = temps[i];
    if (temps[i] < min) min = temps[i];
  }

  console.log("Q85 (min & max):", { min, max });
}

// ------------------------------------------------------------------
// Q86: Classic Interview Question — Find the SECOND LARGEST unique number.
// ------------------------------------------------------------------
{
  const nums = [10, 45, 23, 89, 89, 67, 12];

  // `-Infinity` is smaller than any real number in JavaScript
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i];

    if (current > largest) {
      // Old largest gets demoted to secondLargest
      secondLargest = largest;
      largest = current;
    } else if (current > secondLargest && current !== largest) {
      // `current !== largest` prevents duplicates (like two 89s) from fooling us!
      secondLargest = current;
    }
  }

  console.log("Q86 (second largest):", { largest, secondLargest });
}

// ------------------------------------------------------------------
// Q87: Write a linear search function `findIndexOf(arr, target)`.
//      Return the index if found, or `-1` if not found.
// ------------------------------------------------------------------
{
  function findIndexOf(arr, target) {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === target) {
        return i; // Early return as soon as we find it!
      }
    }
    return -1; // Standard convention in JS when an item isn't found
  }

  const cities = ["Delhi", "Mumbai", "Bengaluru", "Pune"];
  console.log("Q87 (linear search):", {
    puneIndex: findIndexOf(cities, "Pune"),
    goaIndex: findIndexOf(cities, "Goa"),
  });
}

// ------------------------------------------------------------------
// Q88: Count how many times a specific value appears in an array.
// ------------------------------------------------------------------
{
  const votes = ["yes", "no", "yes", "yes", "maybe", "no", "yes"];
  const target = "yes";
  let count = 0;

  for (let i = 0; i < votes.length; i++) {
    if (votes[i] === target) {
      count++;
    }
  }

  console.log(`Q88 ('${target}' appeared):`, count, "times");
}

// ------------------------------------------------------------------
// Q89: Remove all FALSY values from a messy array.
// ------------------------------------------------------------------
{
  const messy = [0, "JS", false, "", 42, null, "React", undefined, NaN, true];
  const cleaned = [];

  for (let i = 0; i < messy.length; i++) {
    // Truthy check! Only truthy items pass the `if` condition.
    if (messy[i]) {
      cleaned.push(messy[i]);
    }
  }

  console.log("Q89 (falsy values removed):", cleaned);
}

// ------------------------------------------------------------------
// Q90: Remove duplicate values from an array while keeping original order.
// ------------------------------------------------------------------
{
  const rawIds = [101, 102, 101, 105, 102, 108, 105];
  const uniqueIds = [];

  for (let i = 0; i < rawIds.length; i++) {
    const id = rawIds[i];
    // Only push if `uniqueIds` does NOT already contain this id
    if (!uniqueIds.includes(id)) {
      uniqueIds.push(id);
    }
  }

  console.log("Q90 (unique IDs):", uniqueIds);
  // NEW THING (ES6 Bonus): `[...new Set(rawIds)]` does the same thing in 1 line!
}

// ------------------------------------------------------------------
// Q91: Check if an array of numbers is already sorted in ascending order.
// ------------------------------------------------------------------
{
  function isSortedAscending(arr) {
    // Stop at `arr.length - 1` because we compare `arr[i]` with `arr[i + 1]`
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] > arr[i + 1]) {
        return false; // Found a pair out of order!
      }
    }
    return true;
  }

  console.log("Q91 (is sorted?):", {
    sortedList: isSortedAscending([2, 5, 9, 14, 20]),
    unsortedList: isSortedAscending([2, 10, 7, 14]),
  });
}
