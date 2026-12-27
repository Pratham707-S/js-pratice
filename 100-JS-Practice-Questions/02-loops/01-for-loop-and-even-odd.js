/*
=====================================================================
  SECTION 2: LOOPS — For Loop, Increment/Decrement, Even & Odd (Q26 to Q34)
=====================================================================
  Topics covered:
  - for loop basics (forward & reverse counting)
  - Increment (i++, ++i, i += 2) and decrement (i--, i -= 2)
  - Even & odd conditions using modulo (%)
  - Running totals (accumulators) & FizzBuzz classic

  Run this file:
    node 100-JS-Practice-Questions/02-loops/01-for-loop-and-even-odd.js
=====================================================================
*/

// ------------------------------------------------------------------
// Q26: Collect numbers from 1 to 10 using a `for` loop.
// ------------------------------------------------------------------
{
  const nums = [];
  for (let i = 1; i <= 10; i++) {
    nums.push(i);
  }
  console.log("Q26 (1 to 10):", nums.join(", "));
}

// ------------------------------------------------------------------
// Q27: Print numbers in reverse from 10 down to 1 using decrement (`i--`).
// ------------------------------------------------------------------
{
  const countdown = [];
  // Start at 10, keep running while i >= 1, subtract 1 each turn
  for (let i = 10; i >= 1; i--) {
    countdown.push(i);
  }
  console.log("Q27 (10 to 1):", countdown.join(", "));
}

// ------------------------------------------------------------------
// Q28: Find all EVEN numbers between 1 and 20.
// ------------------------------------------------------------------
{
  const evens = [];
  for (let i = 1; i <= 20; i++) {
    // A number is even if dividing by 2 leaves remainder 0
    if (i % 2 === 0) {
      evens.push(i);
    }
  }
  console.log("Q28 (evens 1-20):", evens);

  // TIP: You can also step directly by 2 (`for (let i = 2; i <= 20; i += 2)`)
  // to do half as many iterations!
}

// ------------------------------------------------------------------
// Q29: Count how many ODD numbers exist between 1 and 50, and find their sum.
// ------------------------------------------------------------------
{
  let oddCount = 0;
  let oddSum = 0;

  for (let i = 1; i <= 50; i++) {
    if (i % 2 !== 0) {
      oddCount++;
      oddSum += i; // same as: oddSum = oddSum + i
    }
  }

  console.log("Q29 (odd stats 1-50):", { oddCount, oddSum });
}

// ------------------------------------------------------------------
// Q30: Print the multiplication table of 7 (from 7 x 1 to 7 x 10).
// ------------------------------------------------------------------
{
  const tableOf = 7;
  const lines = [];

  for (let i = 1; i <= 10; i++) {
    lines.push(`${tableOf} x ${i} = ${tableOf * i}`);
  }

  console.log("Q30 (table of 7):\n" + lines.join("\n"));
}

// ------------------------------------------------------------------
// Q31: Calculate the sum of numbers from 1 to N (e.g., N = 100).
// ------------------------------------------------------------------
{
  const n = 100;
  let sum = 0;

  for (let i = 1; i <= n; i++) {
    sum += i;
  }

  console.log(`Q31 (sum 1 to ${n}):`, sum);
  // NEW THING (Math bonus): Gauss's formula `(n * (n + 1)) / 2` gives 5050 in O(1)!
}

// ------------------------------------------------------------------
// Q32: Understand Pre-increment (`++x`) vs Post-increment (`x++`).
// ------------------------------------------------------------------
{
  let a = 5;
  // Post-increment: USE current value first (5), THEN increase `a` to 6
  const afterPost = a++;

  let b = 5;
  // Pre-increment: INCREASE `b` to 6 first, THEN use the new value (6)
  const afterPre = ++b;

  console.log("Q32 (++a vs a++):", { afterPost, aNow: a, afterPre, bNow: b });
}

// ------------------------------------------------------------------
// Q33: Classic Interview Question — FizzBuzz from 1 to 15.
//      Divisible by 3 -> "Fizz", by 5 -> "Buzz", by BOTH -> "FizzBuzz".
// ------------------------------------------------------------------
{
  const output = [];

  for (let i = 1; i <= 15; i++) {
    // IMPORTANT ORDER: Check BOTH (3 and 5) FIRST!
    // If you checked `i % 3 === 0` first, 15 would print "Fizz" instead of "FizzBuzz".
    if (i % 3 === 0 && i % 5 === 0) {
      output.push("FizzBuzz");
    } else if (i % 3 === 0) {
      output.push("Fizz");
    } else if (i % 5 === 0) {
      output.push("Buzz");
    } else {
      output.push(i);
    }
  }

  console.log("Q33 (FizzBuzz):", output.join(", "));
}

// ------------------------------------------------------------------
// Q34: Check if a number is Prime (divisible only by 1 and itself).
// ------------------------------------------------------------------
{
  const num = 29;
  let isPrime = true;

  if (num <= 1) {
    isPrime = false;
  } else {
    // We only need to check up to square root of `num` (or `i * i <= num`)
    // because factors always come in pairs (e.g., 36 = 4*9, 6*6).
    for (let i = 2; i * i <= num; i++) {
      if (num % i === 0) {
        isPrime = false;
        break; // No need to keep checking once we find one divisor
      }
    }
  }

  console.log(`Q34: Is ${num} prime?`, isPrime);
}
