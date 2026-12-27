/*
=====================================================================
  SECTION 2: LOOPS — While & Do-While Loops (Q35 to Q42)
=====================================================================
  Topics covered:
  - When to use `while` vs `for` (unknown number of steps)
  - `do...while` (runs AT LEAST ONCE even if condition is false!)
  - Classic digit-manipulation problems (count, sum, reverse, palindrome)
  - Factorial & Fibonacci sequence

  Run this file:
    node 100-JS-Practice-Questions/02-loops/02-while-and-do-while.js
=====================================================================
*/

// ------------------------------------------------------------------
// Q35: Print numbers 1 to 5 using a `while` loop.
// ------------------------------------------------------------------
{
  let i = 1;
  const nums = [];

  // `while` is ideal when we manage the counter or stop-condition manually
  while (i <= 5) {
    nums.push(i);
    i++; // Don't forget to update `i` or it becomes an infinite loop!
  }

  console.log("Q35 (while 1-5):", nums);
}

// ------------------------------------------------------------------
// Q36: Demonstrate `do...while` running once even when the condition is false.
// ------------------------------------------------------------------
{
  let attempts = 0;
  let shouldContinue = false;

  // Unlike `while`, `do...while` executes the body FIRST, then checks the condition.
  // Real-world use: showing a menu at least once or asking for a PIN before validating.
  do {
    attempts++;
  } while (shouldContinue);

  console.log("Q36 (do-while ran attempts):", attempts); // 1
}

// ------------------------------------------------------------------
// Q37: Count how many digits are in a positive integer (e.g., 58392 -> 5 digits).
// ------------------------------------------------------------------
{
  let num = 58392;
  let count = 0;

  // Special case: 0 itself has 1 digit
  if (num === 0) {
    count = 1;
  } else {
    while (num > 0) {
      // Remove the last digit on every step: 58392 -> 5839 -> 583 -> 58 -> 5 -> 0
      num = Math.floor(num / 10);
      count++;
    }
  }

  console.log("Q37 (digit count of 58392):", count);
}

// ------------------------------------------------------------------
// Q38: Find the sum of all digits of a number (e.g., 472 -> 4 + 7 + 2 = 13).
// ------------------------------------------------------------------
{
  let num = 472;
  let digitSum = 0;

  while (num > 0) {
    const lastDigit = num % 10;     // Grab last digit (2, then 7, then 4)
    digitSum += lastDigit;
    num = Math.floor(num / 10);     // Chop off the last digit
  }

  console.log("Q38 (sum of digits of 472):", digitSum);
}

// ------------------------------------------------------------------
// Q39: Reverse a number mathematically using a `while` loop (1234 -> 4321).
// ------------------------------------------------------------------
{
  let num = 1234;
  let reversed = 0;

  while (num > 0) {
    const lastDigit = num % 10;
    // Shift existing digits left (multiply by 10) and add the new digit
    reversed = reversed * 10 + lastDigit;
    num = Math.floor(num / 10);
  }

  console.log("Q39 (reversed 1234):", reversed);
}

// ------------------------------------------------------------------
// Q40: Check if a number is a Palindrome (reads the same forward & backward).
//      Example: 1221 -> true, 1234 -> false
// ------------------------------------------------------------------
{
  const original = 1221;
  let temp = original; // Keep `original` untouched so we can compare at the end!
  let reversed = 0;

  while (temp > 0) {
    const lastDigit = temp % 10;
    reversed = reversed * 10 + lastDigit;
    temp = Math.floor(temp / 10);
  }

  const isPalindrome = original === reversed;
  console.log(`Q40: Is ${original} a palindrome?`, isPalindrome);
}

// ------------------------------------------------------------------
// Q41: Calculate the Factorial of a number (5! = 5 * 4 * 3 * 2 * 1 = 120).
// ------------------------------------------------------------------
{
  const n = 5;
  let factorial = 1; // Start at 1 (not 0! Multiplying by 0 would keep it 0 forever)
  let current = n;

  while (current > 1) {
    factorial *= current;
    current--;
  }

  console.log(`Q41 (${n}!):`, factorial);
}

// ------------------------------------------------------------------
// Q42: Generate the first 8 Fibonacci numbers (0, 1, 1, 2, 3, 5, 8, 13).
// ------------------------------------------------------------------
{
  const totalTerms = 8;
  const fib = [];

  let first = 0;
  let second = 1;
  let count = 0;

  while (count < totalTerms) {
    fib.push(first);
    // Next term is always the sum of the previous two
    const next = first + second;
    first = second;
    second = next;
    count++;
  }

  console.log("Q42 (first 8 Fibonacci):", fib);
}
