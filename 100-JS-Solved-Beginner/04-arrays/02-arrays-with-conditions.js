/*
=====================================================================
  CHAPTER 4: ARRAYS
  Topic 2: Arrays with Conditions (Q84 to Q91)
  Level: Medium
=====================================================================
  Run this file:
    node 100-JS-Solved-Beginner/04-arrays/02-arrays-with-conditions.js
=====================================================================
*/

// ==================================================================
// Q84: Find all budget products priced at Rs.500 or less and store in a new array. [Easy]
// ==================================================================
{
  // Concept:
  // Filtering pattern: naya khali array banao, loop chalao, aur jo item condition pass kare use `push()` karo.

  // Solution:
  const prices = [250, 1200, 450, 800, 500, 150];
  const budgetPrices = [];

  for (let i = 0; i < prices.length; i++) {
    if (prices[i] <= 500) {
      budgetPrices.push(prices[i]);
    }
  }

  console.log("Budget prices (<= 500):", budgetPrices);

  // Output: Budget prices (<= 500): [ 250, 450, 500, 150 ]

  // Explanation:
  // 1. `budgetPrices` ek empty array banaya results rakhne ke liye.
  // 2. Har price par check kiya: kya `prices[i] <= 500` hai?
  // 3. Jo match hue (250, 450, 500, 150), wahi `budgetPrices` mein add hue.

  // Common Mistake:
  // Condition mein `< 500` likh dena jab "500 or less" bola ho — usse 500 miss ho jaata hai.
}

// ==================================================================
// Q85: Count how many orders in a list are above Rs.1000. [Easy]
// ==================================================================
{
  // Concept:
  // Array traversal + `if` condition + counter variable (`count++`).

  // Solution:
  const orderTotals = [450, 1500, 999, 2300, 1200, 300];
  let bigOrdersCount = 0;

  for (let i = 0; i < orderTotals.length; i++) {
    if (orderTotals[i] > 1000) {
      bigOrdersCount++;
    }
  }

  console.log("Orders above Rs.1000:", bigOrdersCount);

  // Output: Orders above Rs.1000: 3

  // Explanation:
  // 1. `bigOrdersCount` 0 se start hua.
  // 2. 1500, 2300, aur 1200 ne `> 1000` pass kiya -> count 3 ban gaya.
  // 3. 999 aur 450 skip ho gaye.

  // Common Mistake:
  // `bigOrdersCount += orderTotals[i]` likh dena — woh COUNT nahi, SUM nikal dega!
}

// ==================================================================
// Q86: Separate an array of user ages into `adults` (>= 18) and `minors` (< 18). [Medium]
// ==================================================================
{
  // Concept:
  // Ek hi loop mein `if / else` use karke ek array ko 2 alag arrays mein baanta ja sakta hai.

  // Solution:
  const ages = [14, 22, 18, 12, 30, 17];
  const adults = [];
  const minors = [];

  for (let i = 0; i < ages.length; i++) {
    if (ages[i] >= 18) {
      adults.push(ages[i]);
    } else {
      minors.push(ages[i]);
    }
  }

  console.log("Adults:", adults);
  console.log("Minors:", minors);

  // Output:
  // Adults: [ 22, 18, 30 ]
  // Minors: [ 14, 12, 17 ]

  // Explanation:
  // 1. Do khali arrays `adults` aur `minors` banaye.
  // 2. Har age check hui: 18 ya upar -> `adults`, warna `minors`.
  // 3. Ek hi loop mein dono lists ready ho gayi.

  // Common Mistake:
  // `ages[i] > 18` likh dena — isse 18 saal ka user galti se `minors` mein chala jayega!
}

// ==================================================================
// Q87: Find the MOST EXPENSIVE (highest) product price in a cart. [Medium]
// ==================================================================
{
  // Concept:
  // Pehle item ko hi `highest` maan lo, phir loop mein har agle item se compare karke update karo.

  // Solution:
  const prices = [450, 1299, 799, 2499, 999];
  let highestPrice = prices[0]; // pehle item ko max maana

  for (let i = 1; i < prices.length; i++) {
    if (prices[i] > highestPrice) {
      highestPrice = prices[i]; // naya bada price mil gaya!
    }
  }

  console.log("Highest price: Rs." + highestPrice);

  // Output: Highest price: Rs.2499

  // Explanation:
  // 1. `highestPrice` shuru mein 450 tha (`prices[0]`).
  // 2. 1299 > 450 -> `highestPrice` 1299 bana.
  // 3. 799 chhota hai -> no change. 2499 > 1299 -> `highestPrice` 2499 bana.
  // 4. 999 chhota hai -> final answer 2499.

  // Common Mistake:
  // `let highestPrice = 0;` maan lena — agar array mein negative numbers hon (jaise temperatures `[-5, -2, -10]`), toh 0 galat answer ban jaata hai! `arr[0]` hamesha safe hai.
}

// ==================================================================
// Q88: Find the CHEAPEST (lowest) product price in a cart. [Medium]
// ==================================================================
{
  // Concept:
  // Highest wale logic ka ulta: `arr[0]` ko `lowest` maano aur `<` se compare karo.

  // Solution:
  const prices = [450, 1299, 199, 2499, 350];
  let lowestPrice = prices[0];

  for (let i = 1; i < prices.length; i++) {
    if (prices[i] < lowestPrice) {
      lowestPrice = prices[i];
    }
  }

  console.log("Lowest price: Rs." + lowestPrice);

  // Output: Lowest price: Rs.199

  // Explanation:
  // 1. Shuru mein `lowestPrice` 450 set kiya.
  // 2. 199 < 450 mila toh `lowestPrice` 199 update ho gaya.
  // 3. Baaki koi bhi 199 se kam nahi tha, isliye final answer 199 raha.

  // Common Mistake:
  // `let lowestPrice = 0;` rakh dena — koi bhi positive price 0 se chhota nahi hota, toh answer hamesha 0 hi aa jayega!
}

// ==================================================================
// Q89: Search if a product ("Watch") exists in the user's cart and find its index. [Medium]
// ==================================================================
{
  // Concept:
  // Linear search: har element ko target se `===` compare karo; milte hi index save karke `break` kar do.

  // Solution:
  const cart = ["Shoes", "Bag", "Watch", "Belt"];
  const searchItem = "Watch";
  let foundIndex = -1; // -1 ka matlab "abhi nahi mila"

  for (let i = 0; i < cart.length; i++) {
    if (cart[i] === searchItem) {
      foundIndex = i;
      break; // mil gaya, aage dhundhne ki zaroorat nahi
    }
  }

  if (foundIndex !== -1) {
    console.log(searchItem + " found at index:", foundIndex);
  } else {
    console.log(searchItem + " not found in cart.");
  }

  // Output: Watch found at index: 2

  // Explanation:
  // 1. `foundIndex` ko `-1` rakha kyunki valid array index kabhi -1 nahi hota (0 se start hota hai).
  // 2. Index 2 par `"Watch"` match hua -> `foundIndex = 2` aur `break`.
  // 3. Loop ke bahar check kiya `foundIndex !== -1` aur result print kiya.

  // Common Mistake:
  // `foundIndex = 0` ko "not found" maan lena — index 0 toh pehle element ka valid index hota hai!
}

// ==================================================================
// Q90: Count how many times "Paid" appears in an order status list. [Medium]
// ==================================================================
{
  // Concept:
  // Frequency count: loop chalao aur jab item target ke barabar ho, counter badhao.

  // Solution:
  const statuses = ["Paid", "Pending", "Paid", "Cancelled", "Paid"];
  let paidCount = 0;

  for (let i = 0; i < statuses.length; i++) {
    if (statuses[i] === "Paid") {
      paidCount++;
    }
  }

  console.log("Total Paid orders:", paidCount);

  // Output: Total Paid orders: 3

  // Explanation:
  // 1. Loop 5 statuses par chala.
  // 2. Index 0, 2, aur 4 par `"Paid"` match hua.
  // 3. `paidCount` 3 bana aur print hua.

  // Common Mistake:
  // `"paid"` (small p) se compare kar dena — JavaScript strings case-sensitive hoti hain, `"Paid" !== "paid"`.
}

// ==================================================================
// Q91: Clean a user input list by keeping ONLY truthy values (remove empty/null/undefined). [Challenging]
// ==================================================================
{
  // Concept:
  // Truthy/Falsy + Array filtering: `if (items[i])` sirf valid truthy values ko pass hone deta hai!

  // Solution:
  const rawNames = ["Aarav", "", null, "Riya", undefined, "Kabir", ""];
  const validNames = [];

  for (let i = 0; i < rawNames.length; i++) {
    if (rawNames[i]) {
      validNames.push(rawNames[i]);
    }
  }

  console.log("Clean user list:", validNames);

  // Output: Clean user list: [ 'Aarav', 'Riya', 'Kabir' ]

  // Explanation:
  // 1. `rawNames` mein kuch khali strings `""`, `null`, aur `undefined` (sab falsy) ghuse hue hain.
  // 2. `if (rawNames[i])` sirf truthy names ("Aarav", "Riya", "Kabir") par true hota hai.
  // 3. Sirf clean names `validNames` array mein push hote hain.

  // Common Mistake:
  // Numbers wale array mein yeh trick lagana jab `0` ek valid value ho — `0` falsy hota hai, isliye `if (0)` usse bhi hata dega!
}
