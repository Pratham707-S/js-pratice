/*
=====================================================================
  SECTION 3: FUNCTIONS — Declarations, Params, Return & Defaults (Q51 to Q59)
=====================================================================
  Topics covered:
  - Function declaration & calling
  - Parameters (placeholders in definition) vs Arguments (actual values passed)
  - `return` vs `console.log` (huge beginner confusion!)
  - Early return (guard clause pattern — cleaner than deeply nested if/else)
  - Default parameters (`= value`)

  Run this file:
    node 100-JS-Practice-Questions/03-functions/01-declarations-params-return.js
=====================================================================
*/

// ------------------------------------------------------------------
// Q51: Write a function `greetUser(name)` that returns a greeting message.
// ------------------------------------------------------------------
{
  // `name` is the PARAMETER (placeholder).
  function greetUser(name) {
    return `Hello, ${name}! Welcome back.`;
  }

  // "Pratham" is the ARGUMENT (actual value passed when calling).
  const message = greetUser("Pratham");
  console.log("Q51:", message);
}

// ------------------------------------------------------------------
// Q52: Show the difference between `console.log` inside a function vs `return`.
// ------------------------------------------------------------------
{
  function logAdd(a, b) {
    const sum = a + b;
    // No `return` statement -> function implicitly returns `undefined`!
    return; // (same as omitting return)
  }

  function returnAdd(a, b) {
    // `return` hands the result back so other code can reuse it
    return a + b;
  }

  const badResult = logAdd(3, 4);        // undefined — can't double it!
  const goodResult = returnAdd(3, 4) * 2; // 14 — reusable!

  console.log("Q52 (no return vs return):", { badResult, goodResult });
}

// ------------------------------------------------------------------
// Q53: Write `isEven(num)` that returns `true` for even numbers, `false` otherwise.
// ------------------------------------------------------------------
{
  function isEven(num) {
    // Clean human tip: `num % 2 === 0` ALREADY evaluates to true or false,
    // so you don't even need `if (num % 2 === 0) return true; else return false;`!
    return num % 2 === 0;
  }

  console.log("Q53:", { is4Even: isEven(4), is9Even: isEven(9) });
}

// ------------------------------------------------------------------
// Q54: Write `divide(a, b)` using EARLY RETURN to guard against dividing by 0.
// ------------------------------------------------------------------
{
  function divide(a, b) {
    // EARLY RETURN (Guard Clause): Handle bad input right at the top and exit!
    // This keeps the main happy-path logic clean and un-nested.
    if (b === 0) {
      return "Cannot divide by zero";
    }

    return a / b;
  }

  console.log("Q54:", { valid: divide(20, 4), zeroCase: divide(20, 0) });
}

// ------------------------------------------------------------------
// Q55: Write `checkPasswordStrength(password)` using multiple early returns.
// ------------------------------------------------------------------
{
  function checkPasswordStrength(password) {
    if (!password) return "Empty password";
    if (password.length < 6) return "Weak (too short)";
    if (password.length < 10) return "Medium";
    return "Strong";
  }

  console.log("Q55:", {
    empty: checkPasswordStrength(""),
    short: checkPasswordStrength("abc"),
    medium: checkPasswordStrength("hello123"),
    strong: checkPasswordStrength("superSecure2026"),
  });
}

// ------------------------------------------------------------------
// Q56: Use DEFAULT PARAMETERS to calculate final price with a default 18% GST tax.
// ------------------------------------------------------------------
{
  // If caller doesn't pass `taxPercent` (or passes `undefined`), JS uses 18.
  function calculateFinalPrice(price, taxPercent = 18) {
    const taxAmount = (price * taxPercent) / 100;
    return price + taxAmount;
  }

  console.log("Q56:", {
    defaultTax: calculateFinalPrice(1000),      // Uses default 18% -> 1180
    customTax: calculateFinalPrice(1000, 5),    // Uses 5% -> 1050
    explicitUndefined: calculateFinalPrice(1000, undefined), // Still uses 18%!
  });

  // INTERVIEW TRAP: Passing `null` does NOT trigger the default parameter!
  // `calculateFinalPrice(1000, null)` treats `null` as 0 in math.
}

// ------------------------------------------------------------------
// Q57: Write a function `findMaxOfThree(a, b, c)` without using `Math.max`.
// ------------------------------------------------------------------
{
  function findMaxOfThree(a, b, c) {
    // Assume `a` is largest first, then update if `b` or `c` beats it.
    // This pattern scales cleanly to any number of values!
    let max = a;
    if (b > max) max = b;
    if (c > max) max = c;
    return max;
  }

  console.log("Q57 (max of 14, 99, 53):", findMaxOfThree(14, 99, 53));
}

// ------------------------------------------------------------------
// Q58: Write a function `countVowels(str)` that counts vowels in any sentence.
// ------------------------------------------------------------------
{
  function countVowels(str) {
    const vowels = "aeiou";
    let count = 0;

    for (let i = 0; i < str.length; i++) {
      const ch = str[i].toLowerCase();
      // NEW THING: `string.includes(char)` checks if `char` exists inside `"aeiou"`.
      if (vowels.includes(ch)) {
        count++;
      }
    }

    return count;
  }

  console.log("Q58 (vowels in 'JavaScript Interview'):", countVowels("JavaScript Interview"));
}

// ------------------------------------------------------------------
// Q59: Write a function `sumAll(...numbers)` that accepts ANY number of arguments.
// ------------------------------------------------------------------
{
  // NEW THING: Rest parameters (`...numbers`) collect all passed arguments into a real Array!
  function sumAll(...numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
      total += numbers[i];
    }
    return total;
  }

  console.log("Q59 (rest params):", {
    twoArgs: sumAll(10, 20),
    fiveArgs: sumAll(1, 2, 3, 4, 5),
  });
}
