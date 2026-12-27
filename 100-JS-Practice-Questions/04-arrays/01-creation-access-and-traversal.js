/*
=====================================================================
  SECTION 4: ARRAYS — Creation, Indexing, Access & Traversal (Q76 to Q83)
=====================================================================
  Topics covered:
  - Creating arrays & checking if something is an array (`Array.isArray`)
  - 0-based indexing & `.length` (`arr[arr.length - 1]` for last item)
  - Reading & updating elements by index (even with `const`!)
  - Forward traversal & reverse traversal
  - In-place reversal using the Two-Pointer technique

  Run this file:
    node 100-JS-Practice-Questions/04-arrays/01-creation-access-and-traversal.js
=====================================================================
*/

// ------------------------------------------------------------------
// Q76: Create an array of 5 skills, print its length, first item, and last item.
// ------------------------------------------------------------------
{
  const skills = ["HTML", "CSS", "JavaScript", "Git", "Node.js"];

  const firstSkill = skills[0];
  const lastSkill = skills[skills.length - 1];

  // NEW THING: `skills.at(-1)` is a modern shortcut for the last element!
  console.log("Q76:", {
    length: skills.length,
    firstSkill,
    lastSkill,
    usingAt: skills.at(-1),
  });
}

// ------------------------------------------------------------------
// Q77: Check whether a variable is an Array (`typeof []` trap!).
// ------------------------------------------------------------------
{
  const nums = [1, 2, 3];
  const user = { name: "Pratham" };

  // INTERVIEW TRAP: `typeof nums` returns "object", NOT "array"!
  // Always use `Array.isArray(val)` to check if something is truly an array.
  console.log("Q77:", {
    typeOfNums: typeof nums,
    isNumsArray: Array.isArray(nums),
    isUserArray: Array.isArray(user),
  });
}

// ------------------------------------------------------------------
// Q78: Update the 2nd and last elements of a `const` array. Why does `const` allow this?
// ------------------------------------------------------------------
{
  const cart = ["Shoes", "Cap", "Watch"];

  // `const` stops you from REASSIGNING the variable (`cart = []` -> Error),
  // but you CAN still modify items inside the same array!
  cart[1] = "Sunglasses";
  cart[cart.length - 1] = "Smartwatch";

  console.log("Q78 (updated const array):", cart);
}

// ------------------------------------------------------------------
// Q79: Swap the first and last elements of an array.
// ------------------------------------------------------------------
{
  const items = ["first", "middle-1", "middle-2", "last"];

  if (items.length >= 2) {
    const temp = items[0];
    items[0] = items[items.length - 1];
    items[items.length - 1] = temp;
  }

  console.log("Q79 (first & last swapped):", items);
}

// ------------------------------------------------------------------
// Q80: Traverse an array FORWARD and calculate the sum and average of all numbers.
// ------------------------------------------------------------------
{
  const marks = [78, 85, 92, 66, 89];
  let total = 0;

  for (let i = 0; i < marks.length; i++) {
    total += marks[i];
  }

  const average = total / marks.length;
  console.log("Q80 (sum & average):", { total, average });
}

// ------------------------------------------------------------------
// Q81: Traverse an array in REVERSE and build a new reversed array (no `.reverse()`).
// ------------------------------------------------------------------
{
  const original = [10, 20, 30, 40, 50];
  const reversed = [];

  // Start from the last valid index (`original.length - 1`) and walk down to 0
  for (let i = original.length - 1; i >= 0; i--) {
    reversed.push(original[i]);
  }

  console.log("Q81 (new reversed array):", { original, reversed });
}

// ------------------------------------------------------------------
// Q82: Reverse an array IN-PLACE (modify original without creating a second array).
//      NEW THING: Two-Pointer Technique — huge interview favorite!
// ------------------------------------------------------------------
{
  const arr = [1, 2, 3, 4, 5, 6];

  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    // Swap left and right elements, then move pointers toward the center
    const temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;

    left++;
    right--;
  }

  console.log("Q82 (in-place reversed):", arr);
}

// ------------------------------------------------------------------
// Q83: Create a new array where every number is doubled (without modifying original).
// ------------------------------------------------------------------
{
  const nums = [3, 6, 9, 12];
  const doubled = [];

  // NEW THING: `for...of` loop is a super clean way to read values when you
  // don't need the index `i`.
  for (const num of nums) {
    doubled.push(num * 2);
  }

  console.log("Q83 (doubled with for..of):", { nums, doubled });
}
