/*
=====================================================================
  SECTION 2: LOOPS — Patterns, Break/Continue & Infinite Loop Debugging (Q43 to Q50)
=====================================================================
  Topics covered:
  - `continue` (skip current turn) vs `break` (exit loop immediately)
  - Nested loops for star & number patterns
  - Reversing a string manually with a loop
  - Infinite loop debugging: spotting the 4 most common infinite loop bugs!

  Run this file:
    node 100-JS-Practice-Questions/02-loops/03-patterns-and-infinite-debug.js
=====================================================================
*/

// ------------------------------------------------------------------
// Q43: Print numbers 1 to 10, but SKIP multiples of 3 using `continue`.
// ------------------------------------------------------------------
{
  const kept = [];

  for (let i = 1; i <= 10; i++) {
    if (i % 3 === 0) {
      continue; // Jumps straight to `i++` for the next turn
    }
    kept.push(i);
  }

  console.log("Q43 (skip multiples of 3):", kept);
}

// ------------------------------------------------------------------
// Q44: Find the FIRST number between 1 and 100 divisible by both 6 and 8,
//      then stop searching immediately using `break`.
// ------------------------------------------------------------------
{
  let firstMatch = null;

  for (let i = 1; i <= 100; i++) {
    if (i % 6 === 0 && i % 8 === 0) {
      firstMatch = i;
      break; // Found it (24) — don't waste work checking 25..100!
    }
  }

  console.log("Q44 (first divisible by 6 & 8):", firstMatch);
}

// ------------------------------------------------------------------
// Q45: Print a right-angled triangle star pattern of height 5.
//      *
//      **
//      ***
//      ****
//      *****
// ------------------------------------------------------------------
{
  const rows = 5;
  let pattern = "";

  // Outer loop controls the row number (1 to 5)
  for (let row = 1; row <= rows; row++) {
    let line = "";
    // Inner loop adds `row` stars to the current line
    for (let col = 1; col <= row; col++) {
      line += "*";
    }
    pattern += line + (row < rows ? "\n" : "");
  }

  console.log("Q45 (star triangle):\n" + pattern);
}

// ------------------------------------------------------------------
// Q46: Print an inverted number triangle (1234 -> 123 -> 12 -> 1).
// ------------------------------------------------------------------
{
  const rows = 4;
  let pattern = "";

  for (let row = rows; row >= 1; row--) {
    let line = "";
    for (let num = 1; num <= row; num++) {
      line += num;
    }
    pattern += line + (row > 1 ? "\n" : "");
  }

  console.log("Q46 (inverted numbers):\n" + pattern);
}

// ------------------------------------------------------------------
// Q47: Reverse a string ("javascript") manually using a loop (no `.reverse()`).
// ------------------------------------------------------------------
{
  const word = "javascript";
  let reversed = "";

  // Strings have `.length` and 0-based indexing just like arrays!
  // Start at the last character (`word.length - 1`) and walk down to 0.
  for (let i = word.length - 1; i >= 0; i--) {
    reversed += word[i];
  }

  console.log("Q47 (reversed string):", reversed);
}

// ------------------------------------------------------------------
// Q48: INFINITE LOOP DEBUG #1 — Wrong Update Direction.
//      BUGGY CODE:
//        for (let i = 10; i >= 1; i++) { console.log(i); }
//      WHY IT HANGS:
//        `i` starts at 10 and keeps GROWING (11, 12, 13...), so `i >= 1`
//        NEVER becomes false!
// ------------------------------------------------------------------
{
  const fixed = [];
  // FIX: Decrement (`i--`) so `i` moves TOWARD the stopping boundary (1).
  for (let i = 10; i >= 1; i--) {
    fixed.push(i);
  }
  console.log("Q48 (fixed wrong direction):", fixed);
}

// ------------------------------------------------------------------
// Q49: INFINITE LOOP DEBUG #2 — Missing Update Before `continue` in `while`.
//      BUGGY CODE:
//        let i = 0;
//        while (i < 5) {
//          if (i === 2) continue; // <--- SKIPS `i++` forever! `i` stays 2!
//          console.log(i);
//          i++;
//        }
//      WHY IT HANGS:
//        In a `while` loop, `continue` jumps back to the condition BEFORE
//        reaching `i++` at the bottom.
// ------------------------------------------------------------------
{
  let i = 0;
  const fixed = [];

  while (i < 5) {
    if (i === 2) {
      i++;      // FIX: Increment BEFORE `continue`!
      continue;
    }
    fixed.push(i);
    i++;
  }

  console.log("Q49 (fixed while+continue):", fixed);
}

// ------------------------------------------------------------------
// Q50: INFINITE LOOP DEBUG #3 — Exact Equality (`!==`) Skipped Past Target.
//      BUGGY CODE:
//        for (let i = 1; i !== 10; i += 2) { console.log(i); }
//      WHY IT HANGS:
//        `i` visits 1, 3, 5, 7, 9, 11, 13... It NEVER equals 10, so `i !== 10`
//        stays true forever!
// ------------------------------------------------------------------
{
  const fixed = [];
  // FIX: Always prefer range bounds (`<=` or `<`) instead of `!==` in loops.
  for (let i = 1; i <= 10; i += 2) {
    fixed.push(i);
  }
  console.log("Q50 (fixed skipped boundary):", fixed);
}
