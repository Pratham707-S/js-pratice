/*
=====================================================================
  CHAPTER 2: LOOPS
  Topic 3: Practical Loop Problems & Infinite Loop Debugging (Q43 to Q50)
  Level: Challenging
=====================================================================
  Run this file:
    node 100-JS-Solved-Beginner/02-loops/03-loop-problems-and-debugging.js
=====================================================================
*/

// ==================================================================
// Q43: Print the price table of a Rs.150 T-shirt for quantities 1 to 5. [Medium]
// ==================================================================
{
  // Concept:
  // Multiplication table ka real-life use: ek product ka price alag-alag quantities ke liye dikhana.

  // Solution:
  const unitPrice = 150;

  for (let qty = 1; qty <= 5; qty++) {
    console.log(qty + " T-shirt(s) = Rs." + unitPrice * qty);
  }

  // Output:
  // 1 T-shirt(s) = Rs.150
  // 2 T-shirt(s) = Rs.300
  // 3 T-shirt(s) = Rs.450
  // 4 T-shirt(s) = Rs.600
  // 5 T-shirt(s) = Rs.750

  // Explanation:
  // 1. `unitPrice` 150 fixed hai.
  // 2. `qty` 1 se 5 tak badhta hai aur har baar `unitPrice * qty` calculate hota hai.
  // 3. Clean formatted table print hoti hai.

  // Common Mistake:
  // `qty = 0` se start kar dena jisse "0 T-shirt(s) = Rs.0" bhi print ho jaata hai.
}

// ==================================================================
// Q44: Stop scanning orders as soon as you find the target order #4 (`break`). [Medium]
// ==================================================================
{
  // Concept:
  // `break` keyword loop ko turant rok deta hai jab humein apna answer mil jaaye.

  // Solution:
  const targetOrder = 4;

  for (let order = 1; order <= 10; order++) {
    console.log("Checking order #" + order);
    if (order === targetOrder) {
      console.log("Found target order #" + order + "! Stopping search.");
      break; // aage 5..10 check karne ki zaroorat nahi
    }
  }

  // Output:
  // Checking order #1
  // Checking order #2
  // Checking order #3
  // Checking order #4
  // Found target order #4! Stopping search.

  // Explanation:
  // 1. Loop 1 se 10 tak search karne ke liye chala.
  // 2. Order 4 milte hi `if` true hua aur `break` ne loop wahin band kar diya.
  // 3. Isse faltu ke 6 extra checks bach gaye.

  // Common Mistake:
  // `break` na lagana — code sahi order dhundhne ke baad bhi 10 tak time waste karta rehta hai.
}

// ==================================================================
// Q45: Skip cancelled order #3 while processing orders 1 to 5 (`continue`). [Medium]
// ==================================================================
{
  // Concept:
  // `continue` sirf CURRENT round ko skip karta hai aur loop ko next round par le jaata hai.

  // Solution:
  const cancelledOrder = 3;

  for (let order = 1; order <= 5; order++) {
    if (order === cancelledOrder) {
      continue; // order #3 ko skip karo, agle order par jao
    }
    console.log("Shipping order #" + order);
  }

  // Output:
  // Shipping order #1
  // Shipping order #2
  // Shipping order #4
  // Shipping order #5

  // Explanation:
  // 1. Order 1 aur 2 ship hue.
  // 2. Order 3 par `continue` chala, isliye neeche wala `console.log` skip ho gaya.
  // 3. Order 4 aur 5 normally ship hue.

  // Common Mistake:
  // `continue` ki jagah `break` laga dena — `break` order 3 par poora loop hi rok dega, 4 aur 5 bhi ship nahi honge!
}

// ==================================================================
// Q46: Separate count of EVEN and ODD numbers from 1 to 15 in one loop. [Challenging]
// ==================================================================
{
  // Concept:
  // Ek hi loop mein 2 alag counters maintain karke ek baar mein dono results nikal sakte hain.

  // Solution:
  let evenCount = 0;
  let oddCount = 0;

  for (let i = 1; i <= 15; i++) {
    if (i % 2 === 0) {
      evenCount++;
    } else {
      oddCount++;
    }
  }

  console.log("Even count:", evenCount, "| Odd count:", oddCount);

  // Output: Even count: 7 | Odd count: 8

  // Explanation:
  // 1. Loop 1 se 15 tak ek hi baar chala.
  // 2. Even mila toh `evenCount++`, warna `oddCount++`.
  // 3. End mein 7 even aur 8 odd numbers mile (7 + 8 = 15).

  // Common Mistake:
  // Do alag loops likhna jab ek hi loop mein `if / else` se kaam cleanly ho sakta hai.
}

// ==================================================================
// Q47: Build a star rating bar (e.g., 4 stars -> "****") using a loop. [Challenging]
// ==================================================================
{
  // Concept:
  // Hum empty string `""` se start karke loop mein characters jod (`+=`) kar text bana sakte hain.

  // Solution:
  const rating = 4;
  let stars = "";

  for (let i = 1; i <= rating; i++) {
    stars += "*"; // har round mein ek star joda
  }

  console.log("Product rating:", stars);

  // Output: Product rating: ****

  // Explanation:
  // 1. `stars` ko khali string `""` se shuru kiya.
  // 2. Loop 4 baar chala: "*" -> "**" -> "***" -> "****".
  // 3. Loop ke bahar poori string `"****"` ek line mein print hui.

  // Common Mistake:
  // `let stars;` ko bina `""` diye chhod dena — tab `undefined + "*"` ban kar `"undefined****"` print ho jaata hai!
}

// ==================================================================
// Q48: Infinite Loop Debugging #1 — Fix a loop moving in the WRONG direction. [Challenging]
// ==================================================================
{
  // Concept:
  // Infinite loop tab banta hai jab counter apni stopping condition se DOOR bhaagta hai.

  // Buggy code (NEVER RUN THIS — hangs forever!):
  // for (let i = 5; i >= 1; i++) {
  //   console.log(i); // i banta jayega 5, 6, 7, 8... kabhi 1 se kam nahi hoga!
  // }

  // Solution:
  // Fix: `i++` ki jagah `i--` lagaya taaki `i` 5 se 1 ki taraf jaaye
  for (let i = 5; i >= 1; i--) {
    console.log("Fixed countdown:", i);
  }

  // Output:
  // Fixed countdown: 5
  // Fixed countdown: 4
  // Fixed countdown: 3
  // Fixed countdown: 2
  // Fixed countdown: 1

  // Explanation:
  // 1. Purane code mein start 5 tha aur condition `i >= 1` thi, par `i++` number badha raha tha.
  // 2. Isliye condition kabhi false nahi hoti thi -> infinite loop!
  // 3. `i--` karne se 5 -> 4 -> 3 -> 2 -> 1 -> 0 par loop safely ruk jaata hai.

  // Common Mistake:
  // Reverse loop likhte waqt aadat se `i++` likh dena.
}

// ==================================================================
// Q49: Infinite Loop Debugging #2 — Fix a `while` loop with a missing update. [Challenging]
// ==================================================================
{
  // Concept:
  // `while` loop mein condition jis variable par depend karti hai, uska update hona 100% zaroori hai.

  // Buggy code (NEVER RUN THIS — hangs forever!):
  // let tries = 1;
  // while (tries <= 3) {
  //   console.log("Trying...", tries);
  //   // BUG: `tries++` likhna bhool gaye! tries hamesha 1 hi rahega!
  // }

  // Solution:
  let tries = 1;
  while (tries <= 3) {
    console.log("Trying...", tries);
    tries++; // Fix: ab `tries` har round mein badhega
  }

  // Output:
  // Trying... 1
  // Trying... 2
  // Trying... 3

  // Explanation:
  // 1. Purane code mein `tries` hamesha 1 rehta tha, isliye `1 <= 3` hamesha true tha.
  // 2. `tries++` add karne se value 1 -> 2 -> 3 -> 4 hui.
  // 3. 4 par `4 <= 3` false hua aur loop safely khatam ho gaya.

  // Common Mistake:
  // `while` loop likhte waqt pehle body likh dena aur end mein increment/decrement dalna bhool jaana.
}

// ==================================================================
// Q50: Infinite Loop Debugging #3 — Fix a loop that skips past `!==` target. [Challenging]
// ==================================================================
{
  // Concept:
  // Loop condition mein `!==` dangerous hota hai kyunki step size target number ko jump kar sakta hai.

  // Buggy code (NEVER RUN THIS — hangs forever!):
  // for (let i = 1; i !== 6; i += 2) {
  //   console.log(i); // i values: 1, 3, 5, 7, 9... 6 kabhi aayega hi nahi!
  // }

  // Solution:
  // Fix: `!==` ki jagah `<=` lagao taaki 6 cross karte hi loop ruk jaaye
  for (let i = 1; i <= 6; i += 2) {
    console.log("Odd step:", i);
  }

  // Output:
  // Odd step: 1
  // Odd step: 3
  // Odd step: 5

  // Explanation:
  // 1. `i` 1 se start hokar +2 se badh raha tha (1, 3, 5, 7...).
  // 2. 6 kabhi nahi aata, isliye `i !== 6` hamesha true rehta aur program hang ho jaata.
  // 3. `i <= 6` lagane se 7 aate hi condition false hui aur loop safely ruk gaya.

  // Common Mistake:
  // Loop mein exact match (`!==`) use karna — hamesha `<`, `<=`, `>`, ya `>=` use karo.
}
