/*
=====================================================================
  CHAPTER 3: FUNCTIONS
  Topic 3: Callbacks & Higher-Order Functions Basics (Q68 to Q75)
  Level: Challenging
=====================================================================
  Run this file:
    node 100-JS-Solved-Beginner/03-functions/03-callbacks-and-hof-basics.js
=====================================================================
*/

// ==================================================================
// Q68: Pass a callback function that runs after a user logs in. [Medium]
// ==================================================================
{
  // Concept:
  // Callback ek normal function hi hota hai jisko hum doosre function ke andar argument ki tarah pass karte hain.

  // Solution:
  function showDashboard(userName) {
    console.log("Opening dashboard for " + userName + "...");
  }

  function loginUser(userName, afterLoginCallback) {
    console.log(userName + " logged in successfully!");
    afterLoginCallback(userName); // ab callback ko call kiya
  }

  // Dhyaan do: `showDashboard` bina `()` ke pass kiya!
  loginUser("Pratham", showDashboard);

  // Output:
  // Pratham logged in successfully!
  // Opening dashboard for Pratham...

  // Explanation:
  // 1. `loginUser` ek Higher-Order Function (HOF) hai kyunki yeh ek function (`afterLoginCallback`) receive karta hai.
  // 2. Pehle login message print hua, phir `afterLoginCallback(userName)` ne `showDashboard("Pratham")` chalaya.
  // 3. Isse login ke baad koi bhi alag kaam (dashboard, email, alert) easily run kar sakte hain.

  // Common Mistake:
  // `loginUser("Pratham", showDashboard())` likh dena — `()` lagane se function turant chal jaata hai aur uska return (`undefined`) pass ho jaata hai!
}

// ==================================================================
// Q69: Send different notifications after placing an order using callbacks. [Medium]
// ==================================================================
{
  // Concept:
  // Callbacks ki power: ek hi main function (`placeOrder`) alag-alag actions ke saath reuse ho sakta hai.

  // Solution:
  function sendEmail(orderId) {
    console.log("Email sent for Order #" + orderId);
  }

  function sendSMS(orderId) {
    console.log("SMS sent for Order #" + orderId);
  }

  function placeOrder(orderId, notifyUser) {
    console.log("Order #" + orderId + " confirmed!");
    notifyUser(orderId);
  }

  placeOrder(101, sendEmail);
  placeOrder(102, sendSMS);

  // Output:
  // Order #101 confirmed!
  // Email sent for Order #101
  // Order #102 confirmed!
  // SMS sent for Order #102

  // Explanation:
  // 1. Pehli baar `sendEmail` callback pass kiya -> order confirm hone par email gaya.
  // 2. Doosri baar `sendSMS` callback pass kiya -> order confirm hone par SMS gaya.
  // 3. `placeOrder` ka code bilkul change nahi karna pada!

  // Common Mistake:
  // `placeOrder` ke andar `sendEmail` ko hardcode kar dena — tab SMS bhejne ke liye poora function edit karna padta.
}

// ==================================================================
// Q70: Pass an inline arrow function as a callback to calculate final price. [Medium]
// ==================================================================
{
  // Concept:
  // Har callback ka alag naam rakhna zaroori nahi — chhota arrow function seedha call ke andar pass kar sakte hain.

  // Solution:
  function processPrice(price, ruleCallback) {
    return ruleCallback(price);
  }

  const festivalPrice = processPrice(1000, (p) => p - 200);
  const priceWithTax = processPrice(1000, (p) => p + 180);

  console.log("Festival price:", festivalPrice);
  console.log("Price with tax:", priceWithTax);

  // Output:
  // Festival price: 800
  // Price with tax: 1180

  // Explanation:
  // 1. `processPrice` price aur ek rule function leta hai, aur us rule ka result return karta hai.
  // 2. Pehli call mein `(p) => p - 200` ne 1000 ko 800 bana diya.
  // 3. Doosri call mein `(p) => p + 180` ne 1000 ko 1180 bana diya.

  // Common Mistake:
  // `processPrice` ke andar `return` bhool jaana (`ruleCallback(price);` bina `return` ke) — tab result bahar nahi aayega!
}

// ==================================================================
// Q71: Build a flexible calculator HOF that accepts any math callback. [Medium]
// ==================================================================
{
  // Concept:
  // Higher-Order Function (HOF) = aisa function jo doosre function ko input mein le YA naya function return kare.

  // Solution:
  function calculate(num1, num2, operation) {
    return operation(num1, num2);
  }

  const add = (a, b) => a + b;
  const subtract = (a, b) => a - b;
  const multiply = (a, b) => a * b;

  console.log("Add:", calculate(20, 5, add));
  console.log("Subtract:", calculate(20, 5, subtract));
  console.log("Multiply:", calculate(20, 5, multiply));

  // Output:
  // Add: 25
  // Subtract: 15
  // Multiply: 100

  // Explanation:
  // 1. `calculate` ko nahi pata ki add karna hai ya multiply — woh bas `operation(num1, num2)` chala deta hai.
  // 2. Humne `add`, `subtract`, aur `multiply` alag callbacks pass kiye.
  // 3. Kal ko `divide` add karna ho toh `calculate` ko touch bhi nahi karna padega.

  // Common Mistake:
  // Callback mein parameter order ulta kar dena (`operation(num2, num1)`) — subtraction mein 20 - 5 aur 5 - 20 alag hota hai!
}

// ==================================================================
// Q72: Write a HOF `repeatAction(times, action)` that runs a callback N times. [Challenging]
// ==================================================================
{
  // Concept:
  // Loop aur callback ko combine karke hum reusable helper functions bana sakte hain.

  // Solution:
  function repeatAction(times, action) {
    for (let i = 1; i <= times; i++) {
      action(i); // current step number bhi callback ko diya
    }
  }

  repeatAction(3, (step) => {
    console.log("Packing item #" + step);
  });

  // Output:
  // Packing item #1
  // Packing item #2
  // Packing item #3

  // Explanation:
  // 1. `repeatAction` 1 se `times` (3) tak loop chalata hai.
  // 2. Har round mein woh `action(i)` callback ko call karta hai.
  // 3. Callback har baar `"Packing item #1"`, `#2`, `#3` print karta hai.

  // Common Mistake:
  // `action` ko loop ke bahar call kar dena — phir woh sirf 1 baar chalega, 3 baar nahi.
}

// ==================================================================
// Q73: Run a callback ONLY when a user is verified (conditional callback). [Challenging]
// ==================================================================
{
  // Concept:
  // Real apps mein callbacks aksar kisi security ya validation check ke baad hi run kiye jaate hain.

  // Solution:
  function runIfVerified(isVerified, onSuccess) {
    if (!isVerified) {
      console.log("Access denied! Please verify your email first.");
      return; // early return — callback nahi chalega
    }

    onSuccess();
  }

  const downloadInvoice = () => {
    console.log("Downloading your invoice PDF...");
  };

  runIfVerified(false, downloadInvoice);
  runIfVerified(true, downloadInvoice);

  // Output:
  // Access denied! Please verify your email first.
  // Downloading your invoice PDF...

  // Explanation:
  // 1. Pehli call mein `isVerified` false hai -> access denied print hua aur early `return` ho gaya.
  // 2. Doosri call mein `isVerified` true hai -> `onSuccess()` chala aur invoice download message print hua.
  // 3. Isse sensitive actions safe rehte hain.

  // Common Mistake:
  // Early `return;` bhool jaana — tab "Access denied!" bhi print hoga aur uske baad invoice bhi download ho jayega!
}

// ==================================================================
// Q74: Build a HOF that checks every item in a price array using a callback. [Challenging]
// ==================================================================
{
  // Concept:
  // Yahi basic idea aage chal kar JS ke built-in array methods mein use hota hai — array par loop chalao aur har item par callback run karo!

  // Solution:
  function forEachPrice(prices, callback) {
    for (let i = 0; i < prices.length; i++) {
      callback(prices[i]);
    }
  }

  const cartPrices = [200, 450, 150];

  forEachPrice(cartPrices, (price) => {
    console.log("Item price: Rs." + price);
  });

  // Output:
  // Item price: Rs.200
  // Item price: Rs.450
  // Item price: Rs.150

  // Explanation:
  // 1. `forEachPrice` ek array aur ek callback function leta hai.
  // 2. `for` loop har index `0, 1, 2` par jaata hai aur `callback(prices[i])` call karta hai.
  // 3. Callback har price ko nicely format karke print kar deta hai.

  // Common Mistake:
  // Loop mein `i <= prices.length` likh dena — last mein ek extra `undefined` print ho jaata hai! Hamesha `i < prices.length` rakho.
}

// ==================================================================
// Q75: Write a HOF that RETURNS a new function (creating custom discount functions). [Challenging]
// ==================================================================
{
  // Concept:
  // Higher-Order Function doosre tarah ka bhi hota hai: jo andar se ek NAYA function return kare!

  // Solution:
  function createFlatDiscount(discountAmount) {
    // Ek naya function return kar rahe hain jise `discountAmount` yaad rehta hai
    return function (price) {
      return price - discountAmount;
    };
  }

  const off100 = createFlatDiscount(100); // Rs.100 off wala function ban gaya
  const off250 = createFlatDiscount(250); // Rs.250 off wala function ban gaya

  console.log("Rs.500 with Rs.100 off:", off100(500));
  console.log("Rs.900 with Rs.250 off:", off250(900));

  // Output:
  // Rs.500 with Rs.100 off: 400
  // Rs.900 with Rs.250 off: 650

  // Explanation:
  // 1. `createFlatDiscount(100)` ne ek naya function banaya jo kisi bhi price se 100 minus karta hai.
  // 2. Humne us returned function ko `off100` mein store kiya aur `off100(500)` call karke 400 paya.
  // 3. Same logic se `off250` banaya jo 900 par 650 deta hai.

  // Common Mistake:
  // `off100` ko number samajh kar print kar dena (`console.log(off100)`) — `off100` ek function hai, result ke liye `off100(500)` call karna padta hai!
}
