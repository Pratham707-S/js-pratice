/*
=====================================================================
  CHAPTER 2: LOOPS
  Topic 2: While Loop & Do-While Loop (Q35 to Q42)
  Level: Medium
=====================================================================
  Run this file:
    node 100-JS-Solved-Beginner/02-loops/02-while-and-do-while.js
=====================================================================
*/

// ==================================================================
// Q35: Send 3 OTP reminder alerts using a `while` loop. [Easy]
// ==================================================================
{
  // Concept:
  // `while` loop tab tak chalta rehta hai jab tak uski condition `true` hoti hai.

  // Solution:
  let reminder = 1; // counter loop ke bahar banaya

  while (reminder <= 3) {
    console.log("OTP Reminder #" + reminder);
    reminder++; // har baar counter badhana zaroori hai
  }

  // Output:
  // OTP Reminder #1
  // OTP Reminder #2
  // OTP Reminder #3

  // Explanation:
  // 1. `reminder` 1 se start hua.
  // 2. Har round par condition `reminder <= 3` check hoti hai aur message print hota hai.
  // 3. `reminder++` ke baad jab value 4 hoti hai, condition false hokar loop ruk jaata hai.

  // Common Mistake:
  // `reminder++` likhna bhool jaana — phir `reminder` hamesha 1 rahega aur infinite loop ban jayega.
}

// ==================================================================
// Q36: Reduce product stock one by one until stock reaches 0 (`while` + decrement). [Easy]
// ==================================================================
{
  // Concept:
  // `while` loop real-world situations ke liye perfect hai jahan kisi value ke 0 hone tak rukna ho.

  // Solution:
  let stock = 4;

  while (stock > 0) {
    console.log("Sold 1 item. Remaining stock:", stock - 1);
    stock--; // stock 1 kam kiya
  }

  console.log("Product sold out!");

  // Output:
  // Sold 1 item. Remaining stock: 3
  // Sold 1 item. Remaining stock: 2
  // Sold 1 item. Remaining stock: 1
  // Sold 1 item. Remaining stock: 0
  // Product sold out!

  // Explanation:
  // 1. Shuru mein `stock` 4 tha.
  // 2. Jab tak `stock > 0` raha, ek-ek item bikta raha aur `stock--` se kam hota gaya.
  // 3. Stock 0 hote hi loop khatam hua aur "Product sold out!" print hua.

  // Common Mistake:
  // Condition `stock >= 0` laga dena — isse stock 0 hone par bhi ek extra baar chal kar -1 dikha dega.
}

// ==================================================================
// Q37: Save money daily until wallet balance reaches at least Rs.500 (`while`). [Medium]
// ==================================================================
{
  // Concept:
  // Jab humein pehle se pata na ho ki kitne rounds lagenge, tab `while` loop best hota hai.

  // Solution:
  let wallet = 150;
  let days = 0;

  while (wallet < 500) {
    wallet += 100; // har din Rs.100 add kiye
    days++;        // kitne din lage woh count kiya
  }

  console.log("Target reached in", days, "days. Final wallet:", wallet);

  // Output: Target reached in 4 days. Final wallet: 550

  // Explanation:
  // 1. Shuru mein wallet mein 150 the.
  // 2. Day 1: 250, Day 2: 350, Day 3: 450, Day 4: 550.
  // 3. 550 par `wallet < 500` false hua, toh loop ruk gaya aur 4 days print hue.

  // Common Mistake:
  // `days` ko count karna bhool jaana ya `wallet` ko condition mein ulta (`wallet > 500`) likh dena.
}

// ==================================================================
// Q38: Simulate max 3 login retry attempts using a `while` loop. [Medium]
// ==================================================================
{
  // Concept:
  // Login attempts ya retry limits ke liye `while` loop bahut use hota hai.

  // Solution:
  let attempt = 1;
  const maxAttempts = 3;

  while (attempt <= maxAttempts) {
    console.log("Login attempt", attempt, "failed.");
    attempt++;
  }

  console.log("Account temporarily locked.");

  // Output:
  // Login attempt 1 failed.
  // Login attempt 2 failed.
  // Login attempt 3 failed.
  // Account temporarily locked.

  // Explanation:
  // 1. `attempt` 1 se start hokar `maxAttempts` (3) tak chalta hai.
  // 2. Har failed attempt print hone ke baad `attempt++` hota hai.
  // 3. 3 attempts poore hone par loop ke bahar account locked message print hota hai.

  // Common Mistake:
  // "Account temporarily locked." ko loop ke andar rakh dena — tab woh har attempt par print hone lagega.
}

// ==================================================================
// Q39: Understand `do...while` — show a welcome menu AT LEAST ONCE even if condition is false. [Medium]
// ==================================================================
{
  // Concept:
  // `do...while` pehle code ko 1 baar zaroor chalata hai, aur condition BAAD mein check karta hai.

  // Solution:
  let showAgain = false;
  let menuShownCount = 0;

  do {
    menuShownCount++;
    console.log("Showing main menu (time #" + menuShownCount + ")");
  } while (showAgain); // condition false hai, phir bhi body 1 baar chali!

  // Output: Showing main menu (time #1)

  // Explanation:
  // 1. `do` block bina condition check kiye seedha run ho gaya.
  // 2. `menuShownCount` 1 bana aur menu 1 baar dikh gaya.
  // 3. Baad mein `while (showAgain)` check hua — false tha, isliye loop dobara nahi chala.

  // Common Mistake:
  // `while` aur `do...while` ko same samajhna — agar `while (showAgain)` hota toh output kuch bhi nahi aata (0 baar chalta).
}

// ==================================================================
// Q40: Print 1 to 3 using `do...while` to see how normal counting works in it. [Medium]
// ==================================================================
{
  // Concept:
  // Jab condition true ho, toh `do...while` bilkul normal `while` loop ki tarah repeat hota hai.

  // Solution:
  let step = 1;

  do {
    console.log("Checkout step:", step);
    step++;
  } while (step <= 3);

  // Output:
  // Checkout step: 1
  // Checkout step: 2
  // Checkout step: 3

  // Explanation:
  // 1. Step 1 print hua, `step` 2 bana -> `2 <= 3` true -> phir chala.
  // 2. Step 2 print hua, `step` 3 bana -> `3 <= 3` true -> phir chala.
  // 3. Step 3 print hua, `step` 4 bana -> `4 <= 3` false -> loop ruk gaya.

  // Common Mistake:
  // `do { ... } while (step <= 3);` ke end mein semicolon `;` bhoolna (good practice hai lagana) ya `step++` bhoolna.
}

// ==================================================================
// Q41: Sum all EVEN numbers from 1 to 10 using a `while` loop. [Medium]
// ==================================================================
{
  // Concept:
  // `while` loop ke andar `if` aur accumulator (`+=`) ko combine karna.

  // Solution:
  let num = 1;
  let evenSum = 0;

  while (num <= 10) {
    if (num % 2 === 0) {
      evenSum += num; // 2 + 4 + 6 + 8 + 10
    }
    num++; // yeh `if` ke BAHAR hona chahiye!
  }

  console.log("Sum of even numbers (1 to 10):", evenSum);

  // Output: Sum of even numbers (1 to 10): 30

  // Explanation:
  // 1. `num` 1 se 10 tak ek-ek karke badhta hai.
  // 2. Jab `num` even hota hai (2, 4, 6, 8, 10), tab woh `evenSum` mein jud jaata hai.
  // 3. Total 2 + 4 + 6 + 8 + 10 = 30 print hota hai.

  // Common Mistake:
  // `num++` ko `if` ke ANDAR rakh dena — agar `num = 1` odd hai toh `if` chalega hi nahi, `num++` bhi nahi chalega, aur infinite loop lag jayega!
}

// ==================================================================
// Q42: Keep applying a Rs.50 gift voucher until remaining bill becomes less than 50. [Medium]
// ==================================================================
{
  // Concept:
  // `while` loop decrement (`-=`) ke saath repeated deductions handle karne mein helpful hai.

  // Solution:
  let bill = 230;
  let vouchersUsed = 0;

  while (bill >= 50) {
    bill -= 50;      // ek Rs.50 voucher apply hua
    vouchersUsed++;
  }

  console.log("Vouchers used:", vouchersUsed, "| Remaining bill:", bill);

  // Output: Vouchers used: 4 | Remaining bill: 30

  // Explanation:
  // 1. Bill 230 -> 180 -> 130 -> 80 -> 30 (4 vouchers use hue).
  // 2. Jab bill 30 bacha, `30 >= 50` false hua aur loop ruk gaya.
  // 3. Result: 4 vouchers use hue aur Rs.30 pay karne bache.

  // Common Mistake:
  // `while (bill > 0)` laga dena — usse 30 mein se bhi 50 minus hokar bill `-20` (negative) ho jaata!
}
