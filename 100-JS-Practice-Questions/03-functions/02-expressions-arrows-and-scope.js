/*
=====================================================================
  SECTION 3: FUNCTIONS — Expressions, Arrow Functions & Scope (Q60 to Q67)
=====================================================================
  Topics covered:
  - Function expression (storing a function inside a variable)
  - Arrow functions (`=>`), implicit return, single-parameter shorthand
  - Hoisting difference: function declaration vs function expression
  - Global scope, Function scope, Block scope, and Lexical scope (nested functions)

  Run this file:
    node 100-JS-Practice-Questions/03-functions/02-expressions-arrows-and-scope.js
=====================================================================
*/

// ------------------------------------------------------------------
// Q60: Rewrite a function declaration as a FUNCTION EXPRESSION.
// ------------------------------------------------------------------
{
  // Function Expression: an anonymous function assigned to a `const` variable.
  // Unlike declarations, expressions are NOT hoisted as callable functions —
  // you MUST define them BEFORE calling them!
  const multiply = function (a, b) {
    return a * b;
  };

  console.log("Q60 (function expression):", multiply(6, 7));
}

// ------------------------------------------------------------------
// Q61: Convert `square(n)` and `add(a, b)` into concise ARROW FUNCTIONS.
// ------------------------------------------------------------------
{
  // Full arrow function with `{}` requires an explicit `return`:
  const add = (a, b) => {
    return a + b;
  };

  // IMPLICIT RETURN: If the body is a single expression, remove `{}` and `return`.
  // With 1 parameter, parentheses are optional (`n => n * n`).
  const square = (n) => n * n;

  console.log("Q61 (arrow functions):", { add: add(8, 12), square: square(9) });
}

// ------------------------------------------------------------------
// Q62: Return an object literal from a one-line arrow function (classic syntax trap!).
// ------------------------------------------------------------------
{
  // INTERVIEW TRAP:
  //   const makeUser = (name) => { name: name }; // BUG! JS thinks `{}` is a code block!
  // FIX: Wrap the returned object in parentheses `({ ... })`.
  const makeUser = (name, role) => ({ name, role });

  console.log("Q62 (arrow returning object):", makeUser("Riya", "Frontend Dev"));
}

// ------------------------------------------------------------------
// Q63: Demonstrate HOISTING — calling a function declaration before its definition.
// ------------------------------------------------------------------
{
  // This WORKS because JS hoists the entire function declaration to the top of its scope.
  const greeting = sayHi("Developer");

  function sayHi(person) {
    return `Hi ${person}! (Called before declaration line)`;
  }

  console.log("Q63 (hoisting):", greeting);
  // Note: If `sayHi` were `const sayHi = (person) => ...`, calling it above would
  // throw a ReferenceError (Temporal Dead Zone).
}

// ------------------------------------------------------------------
// Q64: Show GLOBAL/OUTER scope vs FUNCTION (local) scope & variable shadowing.
// ------------------------------------------------------------------
{
  const appName = "InterviewPrep"; // Outer variable

  function showScope() {
    // Same name `appName` inside the function SHADOWS the outer variable locally
    const appName = "LocalApp";
    const secret = "Only visible inside showScope";
    return { inside: appName, secret };
  }

  console.log("Q64 (shadowing):", {
    fromFunction: showScope(),
    outsideUnchanged: appName, // Outer `appName` is NOT affected!
  });
}

// ------------------------------------------------------------------
// Q65: Show BLOCK SCOPE inside a `for` loop (`let` vs `var`).
// ------------------------------------------------------------------
{
  // With `let`, `i` exists ONLY inside the `for` loop block.
  let sum = 0;
  for (let i = 1; i <= 3; i++) {
    sum += i;
  }

  // With `var`, `j` leaks OUT of the `for` loop into the enclosing function/block!
  for (var j = 1; j <= 3; j++) {
    // loop finishes when j becomes 4
  }

  console.log("Q65 (block scope):", { sum, leakedVarJ: j });
}

// ------------------------------------------------------------------
// Q66: Demonstrate LEXICAL SCOPE — an inner function can read outer variables,
//      but the outer function CANNOT read inner variables.
// ------------------------------------------------------------------
{
  function outerFunction() {
    const outerNote = "From outer";

    function innerFunction() {
      const innerNote = "From inner";
      // Inner can access BOTH its own variables AND outer's variables
      return `${outerNote} + ${innerNote}`;
    }

    // Outer CANNOT access `innerNote` here (would be ReferenceError)
    return innerFunction();
  }

  console.log("Q66 (lexical scope):", outerFunction());
}

// ------------------------------------------------------------------
// Q67: NEW THING (Bonus Preview) — A simple CLOSURE counter!
//      An inner function "remembers" outer variables even AFTER the outer
//      function has finished running.
// ------------------------------------------------------------------
{
  function createCounter() {
    let count = 0; // Private state! Nobody outside can directly mess with `count`

    return function increment() {
      count++;
      return count;
    };
  }

  const counter = createCounter();
  console.log("Q67 (closure counter):", counter(), counter(), counter()); // 1, 2, 3
}
