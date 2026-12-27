/*
=====================================================================
  SECTION 1: JAVASCRIPT BASICS — Conditionals & Truthy/Falsy (Q16 to Q25)
=====================================================================
  Topics covered:
  - if, else if, else
  - All 8 Falsy values in JavaScript
  - Truthy surprises ([] and {} are truthy!)
  - Short-circuiting with || and &&
  - Real-world branching logic (grades, leap year, electricity bill, etc.)

  Run this file:
    node 100-JS-Practice-Questions/01-js-basics/03-conditionals-and-truthy-falsy.js
=====================================================================
*/

// ------------------------------------------------------------------
// Q16: Check whether a number is positive, negative, or zero.
// ------------------------------------------------------------------
{
  const num = -12;

  if (num > 0) {
    console.log(`Q16: ${num} is Positive`);
  } else if (num < 0) {
    console.log(`Q16: ${num} is Negative`);
  } else {
    console.log("Q16: Number is Zero");
  }
}

// ------------------------------------------------------------------
// Q17: Assign a letter grade based on marks (0–100), including invalid mark check.
// ------------------------------------------------------------------
{
  const marks = 84;
  let grade;

  // Always check invalid edge cases FIRST so bad data doesn't slip through
  if (marks < 0 || marks > 100) {
    grade = "Invalid marks";
  } else if (marks >= 90) {
    grade = "A+";
  } else if (marks >= 80) {
    grade = "A";
  } else if (marks >= 70) {
    grade = "B";
  } else if (marks >= 50) {
    grade = "C";
  } else {
    grade = "Fail";
  }

  console.log(`Q17: Marks ${marks} -> Grade ${grade}`);
}

// ------------------------------------------------------------------
// Q18: Find the largest of three numbers using if / else if / else.
// ------------------------------------------------------------------
{
  const a = 42;
  const b = 89;
  const c = 67;
  let largest;

  if (a >= b && a >= c) {
    largest = a;
  } else if (b >= a && b >= c) {
    largest = b;
  } else {
    largest = c;
  }

  console.log("Q18 (largest of 3):", largest);
}

// ------------------------------------------------------------------
// Q19: Check if a given year is a Leap Year.
//      Rule: Divisible by 400, OR (divisible by 4 AND NOT divisible by 100).
// ------------------------------------------------------------------
{
  const year = 2024;
  let isLeapYear = false;

  if (year % 400 === 0) {
    isLeapYear = true;
  } else if (year % 4 === 0 && year % 100 !== 0) {
    isLeapYear = true;
  }

  console.log(`Q19: Is ${year} a leap year?`, isLeapYear);
  // TIP: Try year = 1900 (not leap!) and year = 2000 (leap!) to verify the rule.
}

// ------------------------------------------------------------------
// Q20: Check whether a single character is a vowel or a consonant.
// ------------------------------------------------------------------
{
  const char = "E";
  // Convert to lowercase so we don't have to check both 'a' and 'A'
  const lower = char.toLowerCase();

  if (
    lower === "a" ||
    lower === "e" ||
    lower === "i" ||
    lower === "o" ||
    lower === "u"
  ) {
    console.log(`Q20: '${char}' is a Vowel`);
  } else {
    console.log(`Q20: '${char}' is a Consonant`);
  }
}

// ------------------------------------------------------------------
// Q21: Calculate a tiered electricity bill:
//      - First 100 units: ₹5/unit
//      - Next 100 units (101–200): ₹7/unit
//      - Above 200 units: ₹10/unit
// ------------------------------------------------------------------
{
  const units = 240;
  let bill = 0;

  if (units <= 100) {
    bill = units * 5;
  } else if (units <= 200) {
    bill = 100 * 5 + (units - 100) * 7;
  } else {
    bill = 100 * 5 + 100 * 7 + (units - 200) * 10;
  }

  console.log(`Q21: Bill for ${units} units = ₹${bill}`);
}

// ------------------------------------------------------------------
// Q22: Identify which values are FALSY in JavaScript.
// ------------------------------------------------------------------
{
  // IMPORTANT MEMORIZE LIST — Only these values are falsy in JS:
  // false, 0, -0, 0n, "", null, undefined, NaN
  // EVERYTHING ELSE is truthy!
  const testValues = [false, 0, "", null, undefined, NaN, "0", "false", [], {}];
  const results = [];

  for (let i = 0; i < testValues.length; i++) {
    const val = testValues[i];
    // `Boolean(val)` (or `!!val`) reveals if JS treats it as truthy or falsy
    results.push({ value: val, isTruthy: Boolean(val) });
  }

  // Notice "0", "false", [] (empty array), and {} (empty object) are ALL TRUTHY!
  console.log("Q22 (truthy/falsy check):", results);
}

// ------------------------------------------------------------------
// Q23: Use truthy/falsy check to show a fallback username when input is empty.
// ------------------------------------------------------------------
{
  const userInput = ""; // Empty string is falsy

  // If `userInput` is falsy, `||` falls back to "Guest"
  const displayName = userInput || "Guest";

  console.log("Q23 (display name):", displayName);

  // NEW THING: Nullish Coalescing (`??`) ONLY falls back on `null` or `undefined`.
  // That's super useful when `0` or `""` is a valid value!
  const userScore = 0;
  console.log("Q23 (|| vs ??):", {
    withOr: userScore || 100,       // 100 (bug! 0 was treated as missing)
    withNullish: userScore ?? 100,  // 0   (correct! 0 is kept)
  });
}

// ------------------------------------------------------------------
// Q24: Validate a login attempt (check empty inputs first, then credentials).
// ------------------------------------------------------------------
{
  const enteredEmail = "pratham@example.com";
  const enteredPassword = "secret123";

  if (!enteredEmail || !enteredPassword) {
    console.log("Q24: Please enter both email and password.");
  } else if (
    enteredEmail === "pratham@example.com" &&
    enteredPassword === "secret123"
  ) {
    console.log("Q24: Login successful!");
  } else {
    console.log("Q24: Invalid email or password.");
  }
}

// ------------------------------------------------------------------
// Q25: Categorize a triangle as Equilateral, Isosceles, or Scalene
//      given three side lengths (and verify it can form a valid triangle).
// ------------------------------------------------------------------
{
  const s1 = 5;
  const s2 = 5;
  const s3 = 8;

  // Triangle inequality rule: sum of any two sides must exceed the third
  if (s1 + s2 <= s3 || s1 + s3 <= s2 || s2 + s3 <= s1) {
    console.log("Q25: Not a valid triangle");
  } else if (s1 === s2 && s2 === s3) {
    console.log("Q25: Equilateral triangle (all sides equal)");
  } else if (s1 === s2 || s2 === s3 || s1 === s3) {
    console.log("Q25: Isosceles triangle (two sides equal)");
  } else {
    console.log("Q25: Scalene triangle (all sides different)");
  }
}
