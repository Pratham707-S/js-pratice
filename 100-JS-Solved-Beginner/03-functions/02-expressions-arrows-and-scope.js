/*
=====================================================================
  CHAPTER 3: FUNCTIONS
  Topic 2: Function Expressions, Arrow Functions & Scope (Q60 to Q67)
  Level: Medium
=====================================================================
  Run this file:
    node 100-JS-Solved-Beginner/03-functions/02-expressions-arrows-and-scope.js
=====================================================================
*/

// ==================================================================
// Q60: Store a discount calculator inside a variable using a FUNCTION EXPRESSION. [Easy]
// ==================================================================
{
  // Concept:
  // Function Expression mein hum ek function bana kar usse `const` variable mein store karte hain.

  // Solution:
  const getDiscountedPrice = function (price, discount) {
    return price - discount;
  };

  console.log("After discount:", getDiscountedPrice(900, 150));

  // Output: After discount: 750

  // Explanation:
  // 1. `const getDiscountedPrice = function (price, discount) { ... };` ek function expression hai.
  // 2. Isko call karne ka tareeka bilkul normal function jaisa hi hai: `getDiscountedPrice(900, 150)`.
  // 3. Isse hamesha pehle define karna padta hai, uske baad hi call kar sakte hain.

  // Common Mistake:
  // Function expression ko uski definition line se UPAR call kar dena — isse ReferenceError aata hai!
}

// ==================================================================
// Q61: Rewrite a product tax calculator as an ARROW FUNCTION. [Easy]
// ==================================================================
{
  // Concept:
  // Arrow function (`=>`) function expression likhne ka modern aur chhota tareeka hai.

  // Solution:
  const addDeliveryFee = (amount) => {
    return amount + 40;
  };

  console.log("Total with delivery:", addDeliveryFee(360));

  // Output: Total with delivery: 400

  // Explanation:
  // 1. `function` keyword hata kar parameters ke baad `=>` lagaya.
  // 2. Jab curly braces `{ }` use karte hain, tab `return` likhna zaroori hota hai.
  // 3. `addDeliveryFee(360)` ne 360 + 40 = 400 return kiya.

  // Common Mistake:
  // Curly braces `{ }` lagana aur `return` bhool jaana (`(amount) => { amount + 40 }`) — yeh `undefined` return karega!
}

// ==================================================================
// Q62: Write a clean one-line arrow function with implicit return (no `{}` needed). [Medium]
// ==================================================================
{
  // Concept:
  // Agar arrow function mein sirf EK line ka return ho, toh `{ }` aur `return` dono hata sakte hain.

  // Solution:
  const doublePoints = (points) => points * 2;
  const isAdult = (age) => age >= 18;

  console.log("Double points:", doublePoints(35));
  console.log("Is 21 adult?", isAdult(21));

  // Output:
  // Double points: 70
  // Is 21 adult? true

  // Explanation:
  // 1. `points => points * 2` apne aap `points * 2` ko return kar deta hai (isko implicit return kehte hain).
  // 2. `isAdult(21)` check karta hai `21 >= 18` aur `true` return karta hai.
  // 3. Chhote helper functions aur callbacks ke liye yeh syntax bahut popular hai.

  // Common Mistake:
  // One-line arrow function mein `return` likh dena bina `{}` ke (`(p) => return p * 2`) — yeh SyntaxError deta hai!
}

// ==================================================================
// Q63: Understand GLOBAL scope vs FUNCTION (local) scope. [Medium]
// ==================================================================
{
  // Concept:
  // Bahar bana variable (global/outer) har jagah dikhta hai, par function ke andar bana variable sirf us function ke andar hi exist karta hai.

  // Solution:
  const storeCurrency = "INR"; // outer / global variable

  function showPrice(amount) {
    const label = "Price:"; // local variable (sirf `showPrice` ke andar)
    console.log(label, storeCurrency, amount);
  }

  showPrice(499);
  console.log("Currency outside function:", storeCurrency);
  // Note: Yahan `console.log(label)` likhoge toh ReferenceError aayega!

  // Output:
  // Price: INR 499
  // Currency outside function: INR

  // Explanation:
  // 1. `storeCurrency` bahar bana tha, isliye `showPrice` ke andar aur bahar dono jagah use ho gaya.
  // 2. `label` function ke andar bana tha, isliye function khatam hote hi woh bahar se accessible nahi hota.
  // 3. Local scope ki wajah se alag-alag functions ke variables aapas mein clash nahi karte.

  // Common Mistake:
  // Function ke andar banaye hue variable ko function ke bahar access karne ki koshish karna.
}

// ==================================================================
// Q64: Understand BLOCK SCOPE inside `if` and `for` inside a function. [Medium]
// ==================================================================
{
  // Concept:
  // `let` aur `const` sirf apne sabse nazdeeki `{ }` block ke andar hi kaam karte hain.

  // Solution:
  function checkOffer(isFestival) {
    let message = "Regular price"; // function ke andar har jagah available

    if (isFestival) {
      const offerCode = "DIWALI20"; // sirf is `if` block ke andar available
      message = "Festival offer applied: " + offerCode;
    }

    // Yahan `message` available hai, par `offerCode` nahi!
    return message;
  }

  console.log(checkOffer(true));
  console.log(checkOffer(false));

  // Output:
  // Festival offer applied: DIWALI20
  // Regular price

  // Explanation:
  // 1. `message` ko `if` ke bahar declare kiya, isliye `return message` bina error ke chal gaya.
  // 2. `offerCode` sirf `if` block ke andar chahiye tha, isliye use wahi banaya.
  // 3. `isFestival` false hone par `message` apni initial value "Regular price" hi rakhta hai.

  // Common Mistake:
  // `let message` ko `if` block ke andar declare karna aur phir `if` ke bahar `return message` likhna — ReferenceError aayega!
}

// ==================================================================
// Q65: Understand Variable Shadowing (same variable name inside and outside). [Medium]
// ==================================================================
{
  // Concept:
  // Agar function ke andar usi naam ka naya `let`/`const` banao jo bahar bhi hai, toh andar naya variable use hota hai aur bahar wala safe rehta hai.

  // Solution:
  const userRole = "Customer";

  function showAdminPreview() {
    const userRole = "Admin"; // andar alag variable bana (bahar wala change nahi hua)
    console.log("Inside function:", userRole);
  }

  showAdminPreview();
  console.log("Outside function:", userRole);

  // Output:
  // Inside function: Admin
  // Outside function: Customer

  // Explanation:
  // 1. Bahar `userRole` "Customer" hai.
  // 2. Function ke andar `const userRole = "Admin"` ne ek alag local variable banaya.
  // 3. Isliye bahar wala `userRole` bilkul untouched ("Customer") raha.

  // Common Mistake:
  // Agar andar `const` ya `let` hata kar sirf `userRole = "Admin"` likh dete (aur bahar `let` hota), toh bahar wala variable hi badal jaata!
}

// ==================================================================
// Q66: Nested function scope — inner function can read outer function's variables. [Medium]
// ==================================================================
{
  // Concept:
  // Ek function ke andar bana doosra function apne parent (outer) function ke variables ko read kar sakta hai.

  // Solution:
  function createOrderSummary(customerName, itemCount) {
    const storeName = "ShopEasy";

    function formatLine() {
      // Inner function outer ke `storeName`, `customerName`, `itemCount` sab padh sakta hai
      return storeName + " | " + customerName + " ordered " + itemCount + " items.";
    }

    return formatLine();
  }

  console.log(createOrderSummary("Neha", 3));

  // Output: ShopEasy | Neha ordered 3 items.

  // Explanation:
  // 1. `formatLine` function `createOrderSummary` ke andar bana hai.
  // 2. `formatLine` apne outer function ke variables (`storeName`, `customerName`, `itemCount`) aasaani se read kar sakta hai.
  // 3. Par ulta possible nahi: outer function inner ke variables ko nahi padh sakta.

  // Common Mistake:
  // Inner function ko outer function ke bahar se call karne ki koshish karna — `formatLine` sirf `createOrderSummary` ke andar hi exist karta hai.
}

// ==================================================================
// Q67: Debugging Example — Fix calling a function expression BEFORE defining it. [Medium]
// ==================================================================
{
  // Concept:
  // Function declaration ko upar call kar sakte hain (hoisting), par function expression / arrow function ko PEHLE define karna zaroori hai.

  // Buggy code (kya galat tha):
  // console.log(getShipping(600)); // ReferenceError: Cannot access 'getShipping' before initialization!
  // const getShipping = (total) => (total >= 500 ? 0 : 50);

  // Solution:
  // Fix: Pehle arrow function define kiya, phir usse call kiya
  const getShipping = (total) => {
    if (total >= 500) {
      return 0;
    }
    return 50;
  };

  console.log("Shipping for Rs.600:", getShipping(600));
  console.log("Shipping for Rs.250:", getShipping(250));

  // Output:
  // Shipping for Rs.600: 0
  // Shipping for Rs.250: 50

  // Explanation:
  // 1. Purane code mein `getShipping` ko declare hone se pehle hi call kar diya gaya tha.
  // 2. Arrow functions aur function expressions hoist nahi hote, isliye ReferenceError aaya.
  // 3. Definition ko upar rakhne se code bina error ke chal gaya.

  // Common Mistake:
  // Har function ko hoisting par depend rakhna — clean habit yeh hai ki har function ko call karne se pehle upar define karo.
}
