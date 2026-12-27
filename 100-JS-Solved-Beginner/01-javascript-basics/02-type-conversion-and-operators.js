/*
=====================================================================
  CHAPTER 1: JAVASCRIPT BASICS
  Topic 2: Type Conversion & Operators (Q9 to Q17)
  Level: Easy -> Medium
=====================================================================
  Run this file:
    node 100-JS-Solved-Beginner/01-javascript-basics/02-type-conversion-and-operators.js
=====================================================================
*/

// ==================================================================
// Q9: Convert string prices from a form input into numbers and calculate total. [Easy]
// ==================================================================
{
  // Concept:
  // Form ya input se aane wali values aksar string hoti hain; `Number()` unhe number mein badalta hai.

  // Solution:
  const shirtPriceText = "500";
  const capPriceText = "250";

  // Pehle dono ko number banaya, phir add kiya
  const totalBill = Number(shirtPriceText) + Number(capPriceText);

  console.log("Total bill:", totalBill);

  // Output: Total bill: 750

  // Explanation:
  // 1. `shirtPriceText` aur `capPriceText` strings hain ("500" aur "250").
  // 2. `Number("500")` -> 500 aur `Number("250")` -> 250 ban jaata hai.
  // 3. Dono add hokar 750 dete hain.

  // Common Mistake:
  // Bina `Number()` ke `"500" + "250"` kar dena — isse 750 nahi, `"500250"` string ban jaata hai!
}

// ==================================================================
// Q10: Convert a numeric order ID into a string to create an invoice code. [Easy]
// ==================================================================
{
  // Concept:
  // `String()` kisi bhi number ya boolean ko cleanly string (text) mein convert karta hai.

  // Solution:
  const orderId = 1045;
  const orderIdText = String(orderId); // 1045 -> "1045"
  const invoiceCode = "INV-" + orderIdText;

  console.log(invoiceCode);
  console.log("Type:", typeof orderIdText);

  // Output:
  // INV-1045
  // Type: string

  // Explanation:
  // 1. `orderId` ek number tha (1045).
  // 2. `String(orderId)` ne use `"1045"` string bana diya.
  // 3. Phir `"INV-"` ke saath jod kar `"INV-1045"` banaya.

  // Common Mistake:
  // `string(orderId)` small `s` se likh dena — JS case-sensitive hai, capital `String()` likhna zaroori hai.
}

// ==================================================================
// Q11: Calculate final product price after applying a flat discount and delivery fee. [Easy]
// ==================================================================
{
  // Concept:
  // Arithmetic operators (`+`, `-`, `*`, `/`) basic billing aur calculations ke kaam aate hain.

  // Solution:
  const itemPrice = 800;
  const quantity = 2;
  const discount = 150;
  const deliveryFee = 50;

  const subtotal = itemPrice * quantity;          // 800 * 2 = 1600
  const finalAmount = subtotal - discount + deliveryFee; // 1600 - 150 + 50 = 1500

  console.log("Final payable amount:", finalAmount);

  // Output: Final payable amount: 1500

  // Explanation:
  // 1. Pehle `itemPrice * quantity` se 2 items ka total (1600) nikala.
  // 2. Usme se 150 discount minus kiya -> 1450.
  // 3. Phir 50 delivery fee jodi -> 1500.

  // Common Mistake:
  // Sab kuch ek hi line mein bina steps ke likhna — alag variables (`subtotal`, `finalAmount`) banane se code padhna aur debug karna aasaan hota hai.
}

// ==================================================================
// Q12: Check if an order quantity can be packed evenly in boxes of 2 using `%`. [Easy]
// ==================================================================
{
  // Concept:
  // Modulo operator `%` division ke baad bachne wala remainder (sheshfal) deta hai.

  // Solution:
  const bottles = 7;
  const leftover = bottles % 2; // 7 ko 2 se divide karne par 1 bachta hai

  console.log("Leftover bottles:", leftover);

  // Output: Leftover bottles: 1

  // Explanation:
  // 1. 7 bottles ko 2-2 ke box mein rakha: 3 full boxes (6 bottles).
  // 2. 1 bottle bach gayi, wahi `7 % 2` ka result hai.
  // 3. Agar remainder 0 aaye, matlab number poori tarah divisible (even) hai.

  // Common Mistake:
  // `%` ko percentage samajh lena — JavaScript mein `%` ka matlab remainder hota hai, percentage nahi.
}

// ==================================================================
// Q13: Compare strict equality (`===`) vs loose equality (`==`) for a PIN check. [Medium]
// ==================================================================
{
  // Concept:
  // `==` sirf value check karta hai (type convert karke), jabki `===` value AUR data type dono check karta hai.

  // Solution:
  const savedPin = 1234;       // number
  const enteredPin = "1234";   // string (input box se aaya text)

  console.log("Loose (==):", savedPin == enteredPin);   // true (type ignore kiya)
  console.log("Strict (===):", savedPin === enteredPin); // false (number !== string)

  // Output:
  // Loose (==): true
  // Strict (===): false

  // Explanation:
  // 1. `savedPin` number hai aur `enteredPin` string hai.
  // 2. `==` ne string `"1234"` ko chupke se number 1234 bana diya aur `true` bola.
  // 3. `===` ne type bhi check kiya, aur number vs string alag hone par `false` diya.

  // Common Mistake:
  // Hamesha `==` use karna — professional JS code mein bugs se bachne ke liye hamesha `===` aur `!==` use karte hain.
}

// ==================================================================
// Q14: Check if a customer is eligible for free delivery (order >= 500). [Easy]
// ==================================================================
{
  // Concept:
  // Comparison operators (`>`, `<`, `>=`, `<=`) hamesha `true` ya `false` return karte hain.

  // Solution:
  const cartTotal = 500;
  const minForFreeDelivery = 500;

  const isFreeDelivery = cartTotal >= minForFreeDelivery;

  console.log("Free delivery available:", isFreeDelivery);

  // Output: Free delivery available: true

  // Explanation:
  // 1. `>=` check karta hai ki `cartTotal` 500 se bada YA barabar hai ya nahi.
  // 2. Kyunki 500 barabar hai 500 ke, result `true` aaya.
  // 3. Agar sirf `>` lagate toh 500 par `false` aa jaata.

  // Common Mistake:
  // `=>` likh dena `>=` ki jagah — `=>` arrow function ke liye hota hai, greater-than-or-equal ke liye `>=` hota hai.
}

// ==================================================================
// Q15: Allow checkout only if user is logged in AND cart is not empty (`&&`). [Medium]
// ==================================================================
{
  // Concept:
  // Logical AND (`&&`) tabhi `true` deta hai jab DONO conditions `true` hon.

  // Solution:
  const isLoggedIn = true;
  const cartItems = 3;

  const canCheckout = isLoggedIn && cartItems > 0;

  console.log("Can proceed to checkout:", canCheckout);

  // Output: Can proceed to checkout: true

  // Explanation:
  // 1. Pehli condition `isLoggedIn` -> `true` hai.
  // 2. Doosri condition `cartItems > 0` -> `3 > 0` -> `true` hai.
  // 3. Dono true hain, isliye `&&` ne `true` return kiya.

  // Common Mistake:
  // Single `&` likh dena `&&` ki jagah — logical AND ke liye hamesha double `&&` lagta hai.
}

// ==================================================================
// Q16: Give VIP discount if user is a Prime member OR order total >= 2000 (`||`). [Medium]
// ==================================================================
{
  // Concept:
  // Logical OR (`||`) `true` deta hai agar kam se kam EK condition `true` ho.

  // Solution:
  const isPrimeMember = false;
  const orderTotal = 2500;

  const getsVipDiscount = isPrimeMember || orderTotal >= 2000;

  console.log("VIP discount unlocked:", getsVipDiscount);

  // Output: VIP discount unlocked: true

  // Explanation:
  // 1. `isPrimeMember` false hai.
  // 2. Par `orderTotal >= 2000` (2500 >= 2000) true hai.
  // 3. Kyunki `||` ko sirf ek true chahiye, final result `true` aaya.

  // Common Mistake:
  // `&&` aur `||` mein confuse hona — yaad rakho: `&&` = "dono zaroori", `||` = "koi bhi ek chalega".
}

// ==================================================================
// Q17: Debugging Example — Fix wrong cart total caused by string concatenation. [Medium]
// ==================================================================
{
  // Concept:
  // Jab number aur string ko `+` se jodte hain, toh JS addition nahi karta balki string jod deta hai.

  // Buggy code (kya galat tha):
  // const priceFromInput = "300";
  // const tax = 50;
  // const total = priceFromInput + tax; // "30050" aa raha tha!

  // Solution:
  const priceFromInput = "300";
  const tax = 50;

  // Fix: Pehle string ko `Number()` se number mein convert kiya
  const total = Number(priceFromInput) + tax;

  console.log("Fixed total:", total);

  // Output: Fixed total: 350

  // Explanation:
  // 1. Purane code mein `"300" + 50` ne `"30050"` bana diya kyunki ek side string thi.
  // 2. `Number(priceFromInput)` lagane se `"300"` number `300` ban gaya.
  // 3. Ab `300 + 50` sahi answer `350` deta hai.

  // Common Mistake:
  // User input ko bina `Number()` mein badle math calculations mein use kar lena.
}
