/*
=====================================================================
  CHAPTER 1: JAVASCRIPT BASICS
  Topic 3: Conditionals (if / else if / else) & Truthy/Falsy (Q18 to Q25)
  Level: Medium -> Challenging
=====================================================================
  Run this file:
    node 100-JS-Solved-Beginner/01-javascript-basics/03-conditionals-and-truthy-falsy.js
=====================================================================
*/

// ==================================================================
// Q18: Check if a product is in stock and show the right message. [Easy]
// ==================================================================
{
  // Concept:
  // `if / else` do raaston mein se ek choose karne ke kaam aata hai.

  // Solution:
  const stockCount = 0;

  if (stockCount > 0) {
    console.log("Product is available to buy.");
  } else {
    console.log("Out of stock!");
  }

  // Output: Out of stock!

  // Explanation:
  // 1. `stockCount > 0` check hua: `0 > 0` false hai.
  // 2. Kyunki condition false thi, `if` block skip hua aur `else` block chala.
  // 3. "Out of stock!" print hua.

  // Common Mistake:
  // `if (stockCount > 0);` — `if` ke baad semicolon `;` laga dene se condition wahin khatam ho jaati hai.
}

// ==================================================================
// Q19: Decide shipping charges based on cart value using `if / else if / else`. [Medium]
// ==================================================================
{
  // Concept:
  // Jab 2 se zyada conditions hon, tab `if`, `else if`, aur `else` ki chain use hoti hai.

  // Solution:
  const cartValue = 750;
  let shippingFee;

  if (cartValue >= 1000) {
    shippingFee = 0;   // 1000 ya usse upar free delivery
  } else if (cartValue >= 500) {
    shippingFee = 40;  // 500 se 999 ke beech 40 rupees
  } else {
    shippingFee = 80;  // 500 se kam par 80 rupees
  }

  console.log("Shipping fee:", shippingFee);

  // Output: Shipping fee: 40

  // Explanation:
  // 1. Pehle check hua `750 >= 1000` -> false.
  // 2. Phir `else if` check hua `750 >= 500` -> true! `shippingFee` 40 set ho gayi.
  // 3. Jaise hi ek condition match hoti hai, baaki `else` skip ho jaata hai.

  // Common Mistake:
  // Conditions ka order ulta rakhna — agar `cartValue >= 500` pehle hota toh 1200 par bhi 40 hi lag jaata!
}

// ==================================================================
// Q20: Validate user login with email and password check. [Medium]
// ==================================================================
{
  // Concept:
  // `if / else if / else` aur `&&` ko saath use karke real login validation hoti hai.

  // Solution:
  const savedEmail = "amit@shop.com";
  const savedPass = "pass123";

  const enteredEmail = "amit@shop.com";
  const enteredPass = "wrongpass";

  if (enteredEmail === savedEmail && enteredPass === savedPass) {
    console.log("Login successful!");
  } else if (enteredEmail !== savedEmail) {
    console.log("User not found.");
  } else {
    console.log("Incorrect password.");
  }

  // Output: Incorrect password.

  // Explanation:
  // 1. Pehle check hua kya email AUR password dono match karte hain -> false.
  // 2. Phir check hua kya email galat hai -> false (email sahi hai).
  // 3. Aakhir mein `else` chala kyunki sirf password galat tha.

  // Common Mistake:
  // Condition mein `=` (assignment) likh dena `===` (comparison) ki jagah.
}

// ==================================================================
// Q21: Toggle a user's account blocked status using logical NOT (`!`). [Easy]
// ==================================================================
{
  // Concept:
  // `!` (NOT operator) `true` ko `false` aur `false` ko `true` bana deta hai.

  // Solution:
  const isBlocked = false;

  // `!isBlocked` ka matlab "agar user blocked NAHI hai"
  if (!isBlocked) {
    console.log("Welcome! You can place orders.");
  } else {
    console.log("Account is blocked.");
  }

  // Output: Welcome! You can place orders.

  // Explanation:
  // 1. `isBlocked` ki value `false` hai.
  // 2. `!isBlocked` usko flip karke `true` bana deta hai.
  // 3. Isliye `if` block chala aur welcome message print hua.

  // Common Mistake:
  // `if (isBlocked === false)` likhna galat nahi hai, par `!isBlocked` zyada clean aur standard tareeka hai.
}

// ==================================================================
// Q22: Check if a username input is empty using Truthy and Falsy. [Medium]
// ==================================================================
{
  // Concept:
  // Empty string `""` falsy hoti hai, jabki koi bhi text jaise `"Neha"` truthy hota hai.

  // Solution:
  const enteredUsername = "";

  // Empty string falsy hoti hai, toh `if (enteredUsername)` false ban jaata hai
  if (enteredUsername) {
    console.log("Welcome, " + enteredUsername);
  } else {
    console.log("Please enter your username.");
  }

  // Output: Please enter your username.

  // Explanation:
  // 1. `enteredUsername` ek khali string `""` hai.
  // 2. JS mein 6 common falsy values hoti hain: `false`, `0`, `""`, `null`, `undefined`, `NaN`.
  // 3. Kyunki `""` falsy hai, `else` block chala aur warning print hui.

  // Common Mistake:
  // `" "` (ek space wali string) ko falsy samajh lena — space ek character hai, isliye `" "` truthy hoti hai!
}

// ==================================================================
// Q23: Use `Boolean()` to inspect tricky Truthy vs Falsy values. [Medium]
// ==================================================================
{
  // Concept:
  // `Boolean(value)` se hum seedha check kar sakte hain ki JS kisi value ko truthy maanta hai ya falsy.

  // Solution:
  console.log("0 is:", Boolean(0));          // false (falsy)
  console.log("'' is:", Boolean(""));        // false (falsy)
  console.log("null is:", Boolean(null));    // false (falsy)
  console.log("'0' is:", Boolean("0"));      // true! (non-empty string hamesha truthy)
  console.log("'false' is:", Boolean("false")); // true! (string hai, boolean nahi)

  // Output:
  // 0 is: false
  // '' is: false
  // null is: false
  // '0' is: true
  // 'false' is: true

  // Explanation:
  // 1. Number `0`, khali string `""`, aur `null` falsy hote hain.
  // 2. Lekin `"0"` aur `"false"` quotes ke andar hain — koi bhi non-empty string hamesha truthy hoti hai!
  // 3. Yeh interview mein bahut baar pucha jaata hai.

  // Common Mistake:
  // `"false"` string ko falsy maan lena — quotes lagte hi woh text ban jaata hai aur truthy hota hai.
}

// ==================================================================
// Q24: Show a default display name when the user hasn't set one (`||` fallback). [Challenging]
// ==================================================================
{
  // Concept:
  // `||` operator pehli truthy value return karta hai — isse easy fallback/default value milti hai.

  // Solution:
  const userNickName = ""; // user ne nickname khali chhoda (falsy)
  const displayName = userNickName || "Guest User";

  console.log("Hello, " + displayName);

  // Output: Hello, Guest User

  // Explanation:
  // 1. JS ne pehle `userNickName` check kiya — woh `""` (falsy) tha.
  // 2. Isliye `||` aage badha aur right side wali value `"Guest User"` pick kar li.
  // 3. Agar `userNickName` `"Priya"` hota, toh wahi print hota.

  // Common Mistake:
  // Agar valid value `0` ho (jaise `let discount = 0;`), toh `discount || 10` galti se `10` de dega kyunki `0` falsy hota hai!
}

// ==================================================================
// Q25: Debugging Example — Fix wrong discount tier caused by bad `else if` order. [Challenging]
// ==================================================================
{
  // Concept:
  // `if / else if` hamesha upar se neeche check hota hai, isliye badi (strict) condition pehle aani chahiye.

  // Buggy code (kya galat tha):
  // const orderAmount = 3500;
  // if (orderAmount >= 1000) { console.log("10% off"); }      // 3500 yahin ruk gaya!
  // else if (orderAmount >= 3000) { console.log("25% off"); } // yeh kabhi nahi chala!

  // Solution:
  const orderAmount = 3500;
  let discountLabel;

  // Fix: Sabse badi condition (`>= 3000`) sabse upar rakhi
  if (orderAmount >= 3000) {
    discountLabel = "25% off";
  } else if (orderAmount >= 1000) {
    discountLabel = "10% off";
  } else {
    discountLabel = "No discount";
  }

  console.log("Order of " + orderAmount + " gets:", discountLabel);

  // Output: Order of 3500 gets: 25% off

  // Explanation:
  // 1. Purane code mein `>= 1000` upar tha, isliye 3500 pehli condition mein hi match hokar 10% de raha tha.
  // 2. Humne `>= 3000` ko pehle rakha, phir `>= 1000`, aur last mein `else`.
  // 3. Ab 3500 ko sahi discount `"25% off"` milta hai.

  // Common Mistake:
  // Conditions ko random order mein likh dena aur sirf ek hi number se test karna.
}
