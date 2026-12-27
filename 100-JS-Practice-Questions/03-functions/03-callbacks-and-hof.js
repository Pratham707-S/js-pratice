/*
=====================================================================
  SECTION 3: FUNCTIONS — Callbacks & Higher-Order Functions (Q68 to Q75)
=====================================================================
  Topics covered:
  - What is a Callback? (A function passed as an argument to another function)
  - What is a Higher-Order Function (HOF)?
      A function that EITHER:
        1) Takes one or more functions as arguments, OR
        2) Returns a new function.
  - Building mini versions of real JS HOFs (`forEach`, `map`, `filter`) by hand!

  Run this file:
    node 100-JS-Practice-Questions/03-functions/03-callbacks-and-hof.js
=====================================================================
*/

// ------------------------------------------------------------------
// Q68: Write a function `processUser(name, callback)` that prepares a name
//      and hands it off to a callback function.
// ------------------------------------------------------------------
{
  function processUser(name, callback) {
    const cleanedName = name.trim();
    // Call the function that was passed in
    return callback(cleanedName);
  }

  function welcomeMessage(user) {
    return `Welcome aboard, ${user}!`;
  }

  // Pass `welcomeMessage` WITHOUT `()` — we pass the function itself, not its result!
  console.log("Q68 (basic callback):", processUser("  Pratham  ", welcomeMessage));
}

// ------------------------------------------------------------------
// Q69: Build a reusable `calculate(a, b, operationCallback)` HOF that works
//      for add, subtract, multiply, or any future operation.
// ------------------------------------------------------------------
{
  function calculate(a, b, operation) {
    return operation(a, b);
  }

  const add = (x, y) => x + y;
  const subtract = (x, y) => x - y;
  const multiply = (x, y) => x * y;

  console.log("Q69 (calculator HOF):", {
    add: calculate(12, 4, add),
    sub: calculate(12, 4, subtract),
    mul: calculate(12, 4, multiply),
    // You can also pass an inline arrow function directly!
    power: calculate(2, 5, (x, y) => x ** y),
  });
}

// ------------------------------------------------------------------
// Q70: Write a HOF `repeatTask(times, actionCallback)` that runs an action N times.
// ------------------------------------------------------------------
{
  function repeatTask(times, action) {
    for (let i = 1; i <= times; i++) {
      action(i);
    }
  }

  const logLines = [];
  repeatTask(4, (step) => {
    logLines.push(`Step #${step}`);
  });

  console.log("Q70 (repeatTask):", logLines);
}

// ------------------------------------------------------------------
// Q71: Write a HOF `formatText(text, formatterCallback)` with multiple formatters.
// ------------------------------------------------------------------
{
  function formatText(text, formatter) {
    return formatter(text);
  }

  const toShout = (str) => str.toUpperCase() + "!";
  const toSlug = (str) => str.toLowerCase().replaceAll(" ", "-");

  console.log("Q71 (formatters):", {
    shout: formatText("keep practicing", toShout),
    slug: formatText("JavaScript Basics Guide", toSlug),
  });
}

// ------------------------------------------------------------------
// Q72: Build YOUR OWN `customForEach(arr, callback)` to understand how
//      callbacks work under the hood with arrays.
// ------------------------------------------------------------------
{
  function customForEach(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
      callback(arr[i], i);
    }
  }

  const fruits = ["apple", "mango", "banana"];
  const labeled = [];

  customForEach(fruits, (fruit, index) => {
    labeled.push(`${index + 1}. ${fruit}`);
  });

  console.log("Q72 (customForEach):", labeled);
}

// ------------------------------------------------------------------
// Q73: Build YOUR OWN `customMap(arr, transformCallback)` that returns a
//      NEW transformed array without changing the original.
// ------------------------------------------------------------------
{
  function customMap(arr, transform) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
      result.push(transform(arr[i]));
    }
    return result;
  }

  const prices = [100, 250, 400];
  const discountedPrices = customMap(prices, (price) => price * 0.9); // 10% off

  console.log("Q73 (customMap):", { original: prices, discountedPrices });
}

// ------------------------------------------------------------------
// Q74: Build YOUR OWN `customFilter(arr, checkCallback)` that keeps only items
//      for which the callback returns `true`.
// ------------------------------------------------------------------
{
  function customFilter(arr, checkFn) {
    const kept = [];
    for (let i = 0; i < arr.length; i++) {
      if (checkFn(arr[i])) {
        kept.push(arr[i]);
      }
    }
    return kept;
  }

  const scores = [35, 78, 49, 92, 61, 28];
  const passingScores = customFilter(scores, (score) => score >= 50);

  console.log("Q74 (customFilter):", { scores, passingScores });
}

// ------------------------------------------------------------------
// Q75: Write a HOF that RETURNS a new function — `createMultiplier(factor)`.
// ------------------------------------------------------------------
{
  // A function factory! Pass `2` to get a `double` function, `3` to get `triple`.
  function createMultiplier(factor) {
    return function (num) {
      return num * factor;
    };
  }

  const double = createMultiplier(2);
  const triple = createMultiplier(3);

  console.log("Q75 (function returning function):", {
    double7: double(7),
    triple7: triple(7),
  });
}
