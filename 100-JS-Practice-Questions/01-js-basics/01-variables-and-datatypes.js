/*
=====================================================================
  SECTION 1: JAVASCRIPT BASICS — Variables & Data Types (Q1 to Q7)
=====================================================================
  Topics covered:
  - let, const, var (reassignment & block scope)
  - Primitive data types (string, number, boolean, undefined, null, bigint, symbol)
  - typeof operator & classic JS quirks
  - Template literals & clean swapping

  Run this file:
    node 100-JS-Practice-Questions/01-js-basics/01-variables-and-datatypes.js
=====================================================================
*/

// ------------------------------------------------------------------
// Q1: Declare a student's name (cannot change), age (can change),
//     and isEnrolled status, then print a clean summary sentence.
// ------------------------------------------------------------------
{
  // Use `const` by default whenever the value won't be reassigned.
  // Use `let` only when you know the value will change later.
  const studentName = "Aarav";
  let age = 21;
  const isEnrolled = true;

  // Next year, age increases — works because we used `let`
  age = age + 1;

  // NEW THING: Template literals (`...`) let you plug variables straight
  // into a string with ${variable}, much cleaner than using `+` everywhere.
  console.log(`Q1: ${studentName} is ${age} years old. Enrolled: ${isEnrolled}`);
}

// ------------------------------------------------------------------
// Q2: Show the practical difference between `var` and `let` inside an `if` block.
// ------------------------------------------------------------------
{
  if (true) {
    var leakedVar = "I escaped the if-block!";
    let blockScopedLet = "I stay inside the if-block.";
    console.log("Q2 (inside block):", blockScopedLet);
  }

  // `var` ignores block `{}` scope (it is function-scoped), which causes bugs.
  console.log("Q2 (outside block):", leakedVar);
  // Trying to log `blockScopedLet` here would throw a ReferenceError.
}

// ------------------------------------------------------------------
// Q3: Swap two numbers (a = 10, b = 25) using a temporary variable.
// ------------------------------------------------------------------
{
  let a = 10;
  let b = 25;

  // Classic human approach: save `a` in a temporary cup before overwriting it
  let temp = a;
  a = b;
  b = temp;

  console.log("Q3 (swapped):", { a, b });

  // NEW THING (ES6 Bonus): You can also swap in 1 line using destructuring:
  // [a, b] = [b, a];
}

// ------------------------------------------------------------------
// Q4: Swap two numbers WITHOUT using a third temporary variable.
// ------------------------------------------------------------------
{
  let x = 7;
  let y = 13;

  // Math trick often asked in fresher interviews:
  x = x + y; // x becomes 20
  y = x - y; // y becomes 20 - 13 = 7
  x = x - y; // x becomes 20 - 7 = 13

  console.log("Q4 (swapped without temp):", { x, y });
}

// ------------------------------------------------------------------
// Q5: Create one variable of every primitive data type and print its `typeof`.
// ------------------------------------------------------------------
{
  const text = "Hello JS";       // string
  const score = 98.5;            // number (JS has one type for both int & float)
  const isReady = false;         // boolean
  let notAssigned;               // undefined (declared, no value given yet)
  const emptyValue = null;       // null (intentionally empty)
  const hugeNum = 9007199254740993n; // bigint (note the `n` at the end)
  const uniqueId = Symbol("id"); // symbol (guaranteed unique)

  console.log("Q5 types:", {
    text: typeof text,
    score: typeof score,
    isReady: typeof isReady,
    notAssigned: typeof notAssigned,
    emptyValue: typeof emptyValue, // INTERVIEW TRAP: returns "object"! (historic JS bug)
    hugeNum: typeof hugeNum,
    uniqueId: typeof uniqueId,
  });
}

// ------------------------------------------------------------------
// Q6: Safely check if a value is `null` (since `typeof null === "object"`).
// ------------------------------------------------------------------
{
  const userProfile = null;

  // Don't rely on `typeof userProfile === "null"` — that is ALWAYS false!
  // Always compare directly using strict equality `=== null`.
  const isActuallyNull = userProfile === null;

  console.log("Q6 (is null?):", isActuallyNull);
}

// ------------------------------------------------------------------
// Q7: Explain the difference between `undefined` and `null` in real code,
//     and check if `NaN` is a number.
// ------------------------------------------------------------------
{
  let phoneNumber;       // JS sets this to `undefined` automatically
  let middleName = null; // Developer intentionally says "this person has none"

  const brokenMath = "abc" * 5; // Produces NaN (Not-a-Number)

  // INTERVIEW TRAP 1: `typeof NaN` is "number"!
  // INTERVIEW TRAP 2: `NaN === NaN` is FALSE! Always use `Number.isNaN(val)`.
  console.log("Q7:", {
    phoneNumber,
    middleName,
    brokenMath,
    typeOfNaN: typeof brokenMath,
    isBrokenMathNaN: Number.isNaN(brokenMath), // NEW THING: safer than global isNaN()
  });
}
