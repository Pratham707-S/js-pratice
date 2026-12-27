/*
=====================================================================
  CHAPTER 1: JAVASCRIPT BASICS
  Topic 1: Variables (let, const, var) & Data Types (Q1 to Q8)
  Level: Easy
=====================================================================
  Run this file:
    node 100-JS-Solved-Beginner/01-javascript-basics/01-variables-and-data-types.js
=====================================================================
*/

// ==================================================================
// Q1: Update a user's age. [Easy]
// ==================================================================
{
  // Concept:
  // `let` se banaya gaya variable baad mein dubara change (reassign) ho sakta hai.

  // Solution:
  let age = 20; // shuru mein age 20 rakhi
  age = 25;     // ab age update karke 25 kar di

  console.log(age);

  // Output: 25

  // Explanation:
  // 1. `let age = 20` se humne ek changeable variable banaya aur 20 store kiya.
  // 2. `age = 25` se usi variable ki value badal kar 25 kar di.
  // 3. `console.log(age)` updated value 25 print karta hai.

  // Common Mistake:
  // Dobara `let age = 25;` likh dena — ek hi scope mein `let` ko 2 baar declare karne par SyntaxError aata hai.
}

// ==================================================================
// Q2: Store a fixed website name that should never change. [Easy]
// ==================================================================
{
  // Concept:
  // `const` un values ke liye use hota hai jo kabhi reassign nahi honi chahiye.

  // Solution:
  const siteName = "ShopEasy"; // fixed brand name

  console.log(siteName);

  // Output: ShopEasy

  // Explanation:
  // 1. `const` ka matlab constant (fixed) hota hai.
  // 2. `siteName` mein "ShopEasy" string store ki.
  // 3. Ab agar koi galti se `siteName = "Other"` karega toh JS error dekar bacha lega.

  // Common Mistake:
  // `const siteName;` ko bina value diye chhod dena — `const` ko declare karte waqt value dena zaroori hai.
}

// ==================================================================
// Q3: Store a user's basic profile details using all main data types. [Easy]
// ==================================================================
{
  // Concept:
  // JS ke main data types: string (text), number, boolean (true/false), undefined, aur null.

  // Solution:
  const userName = "Rohan";       // string (quotes ke andar text)
  const totalOrders = 4;          // number (bina quotes ke number)
  const isLoggedIn = true;        // boolean (sirf true ya false)
  let savedAddress;               // undefined (abhi koi value nahi di)
  const appliedCoupon = null;     // null (jaan-boojh kar khali rakha hai)

  console.log(userName, totalOrders, isLoggedIn, savedAddress, appliedCoupon);

  // Output: Rohan 4 true undefined null

  // Explanation:
  // 1. Text hamesha quotes ("...") mein hota hai -> string.
  // 2. Numbers aur booleans bina quotes ke likhe jaate hain.
  // 3. `savedAddress` ko value nahi di, toh JS ne khud `undefined` de diya.
  // 4. `appliedCoupon = null` ka matlab user ne koi coupon apply nahi kiya hai.

  // Common Mistake:
  // `const isLoggedIn = "true";` likh dena — quotes lagane se woh boolean nahi, string ban jaata hai.
}

// ==================================================================
// Q4: Check the data type of product details using `typeof`. [Easy]
// ==================================================================
{
  // Concept:
  // `typeof` operator batata hai ki kisi variable ke andar kis type ki value stored hai.

  // Solution:
  const productName = "Headphones";
  const price = 1499;
  const inStock = false;

  console.log(typeof productName); // string check
  console.log(typeof price);       // number check
  console.log(typeof inStock);     // boolean check

  // Output:
  // string
  // number
  // boolean

  // Explanation:
  // 1. `typeof productName` "string" deta hai kyunki value quotes mein hai.
  // 2. `typeof price` "number" deta hai.
  // 3. `typeof inStock` "boolean" deta hai.

  // Common Mistake:
  // `typeof null` check karne par JS "object" return karta hai (yeh JS ka purana bug hai, "null" nahi aata).
}

// ==================================================================
// Q5: Understand the difference between `undefined` and `null` in a user profile. [Easy]
// ==================================================================
{
  // Concept:
  // `undefined` matlab value abhi set hi nahi hui; `null` matlab value jaan-boojh kar empty rakhi gayi hai.

  // Solution:
  let phoneNumber;           // user ne abhi phone number enter nahi kiya
  let referralCode = null;   // user ke paas koi referral code nahi hai

  console.log("Phone:", phoneNumber);
  console.log("Referral:", referralCode);

  // Output:
  // Phone: undefined
  // Referral: null

  // Explanation:
  // 1. `phoneNumber` declare kiya par koi value nahi di, isliye JS ne `undefined` assign kiya.
  // 2. `referralCode` mein humne khud `null` dala "nothing / empty" dikhane ke liye.
  // 3. Dono print karne par clear difference dikhta hai.

  // Common Mistake:
  // `null` ko `"null"` string samajh lena — `"null"` ek text hai, khali value nahi.
}

// ==================================================================
// Q6: Track a shopping cart item count as user adds and removes items. [Easy]
// ==================================================================
{
  // Concept:
  // `let` variable ko baar-baar update kiya ja sakta hai jab real app mein state change ho.

  // Solution:
  let cartCount = 0;           // shuru mein cart khali hai
  cartCount = cartCount + 2;   // user ne 2 products add kiye
  cartCount = cartCount - 1;   // user ne 1 product hata diya

  console.log("Items in cart:", cartCount);

  // Output: Items in cart: 1

  // Explanation:
  // 1. Shuru mein `cartCount` 0 tha.
  // 2. `cartCount + 2` se value 2 ban gayi aur wapas `cartCount` mein save ho gayi.
  // 3. Phir 1 minus karne par final value 1 bachi.

  // Common Mistake:
  // `const cartCount = 0;` use kar lena — `const` ko update karoge toh TypeError aayega.
}

// ==================================================================
// Q7: Understand why `let` is safer than `var` inside an `if` block. [Easy]
// ==================================================================
{
  // Concept:
  // `var` block `{ }` ko respect nahi karta aur bahar leak ho jaata hai, jabki `let` block ke andar hi rehta hai.

  // Solution:
  if (true) {
    var oldStatus = "Active";     // block ke bahar bhi access ho jayega
    let safeStatus = "Verified";  // sirf is block ke andar hi kaam karega
    console.log("Inside block:", safeStatus);
  }

  console.log("Outside block (var leaked):", oldStatus);

  // Output:
  // Inside block: Verified
  // Outside block (var leaked): Active

  // Explanation:
  // 1. `safeStatus` ko `let` se banaya, isliye woh sirf `if` block ke andar safe hai.
  // 2. `oldStatus` ko `var` se banaya, toh woh `if` block ke bahar bhi dikh gaya.
  // 3. Real projects mein bugs se bachne ke liye hamesha `let` ya `const` use karte hain, `var` nahi.

  // Common Mistake:
  // `safeStatus` ko `if` block ke bahar print karne ki koshish karna — isse ReferenceError aata hai.
}

// ==================================================================
// Q8: Debugging Example — Fix a broken `const` reassignment error in order status. [Easy]
// ==================================================================
{
  // Concept:
  // Jab kisi variable ki value aage change honi ho, toh `const` ki jagah `let` use karna chahiye.

  // Buggy code (kya galat tha):
  // const orderStatus = "Pending";
  // orderStatus = "Delivered"; // TypeError: Assignment to constant variable!

  // Solution:
  let orderStatus = "Pending"; // `const` ko `let` mein badla kyunki status change hoga
  orderStatus = "Delivered";   // ab update bina error ke chalega

  console.log("Order status:", orderStatus);

  // Output: Order status: Delivered

  // Explanation:
  // 1. Purane code mein `orderStatus` ko `const` banaya tha, isliye update karne par error aaya.
  // 2. Humne `const` ko `let` se replace kiya kyunki order ka status "Pending" se "Delivered" hota hai.
  // 3. Ab updated status cleanly print hota hai.

  // Common Mistake:
  // Har variable ko `let` bana dena — rule simple hai: pehle `const` lagao, aur sirf jab value change karni ho tab `let` karo.
}
