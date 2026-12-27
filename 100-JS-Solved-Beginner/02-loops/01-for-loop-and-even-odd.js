/*
=====================================================================
  CHAPTER 2: LOOPS
  Topic 1: For Loop, Increment/Decrement & Even/Odd (Q26 to Q34)
  Level: Easy
=====================================================================
  Run this file:
    node 100-JS-Solved-Beginner/02-loops/01-for-loop-and-even-odd.js
=====================================================================
*/

// ==================================================================
// Q26: Print order numbers from 1 to 5 using a `for` loop. [Easy]
// ==================================================================
{
  // Concept:
  // `for` loop tab use hota hai jab humein pata ho ki kaam kitni baar repeat karna hai.

  // Solution:
  for (let i = 1; i <= 5; i++) {
    console.log("Order #" + i);
  }

  // Output:
  // Order #1
  // Order #2
  // Order #3
  // Order #4
  // Order #5

  // Explanation:
  // 1. `let i = 1` se loop 1 se start hua.
  // 2. `i <= 5` jab tak true hai, tab tak body chalegi.
  // 3. Har round ke baad `i++` value ko 1 se badha deta hai (1 -> 2 -> 3 -> 4 -> 5 -> 6 par stop).

  // Common Mistake:
  // `i < 5` likh dena jab 5 tak print karna ho — `i < 5` sirf 4 tak chalta hai.
}

// ==================================================================
// Q27: Print a flash-sale countdown from 5 down to 1 using decrement (`i--`). [Easy]
// ==================================================================
{
  // Concept:
  // Reverse counting ke liye bade number se start karke `i--` (decrement) use karte hain.

  // Solution:
  for (let sec = 5; sec >= 1; sec--) {
    console.log("Sale starts in: " + sec);
  }

  // Output:
  // Sale starts in: 5
  // Sale starts in: 4
  // Sale starts in: 3
  // Sale starts in: 2
  // Sale starts in: 1

  // Explanation:
  // 1. `sec` 5 se start hua.
  // 2. Condition `sec >= 1` hai, matlab 1 tak chalega.
  // 3. `sec--` har step par 1 kam karta hai (5, 4, 3, 2, 1).

  // Common Mistake:
  // `sec <= 1` likh dena — 5 <= 1 shuru mein hi false ho jaata hai aur loop 1 baar bhi nahi chalta.
}

// ==================================================================
// Q28: Print only EVEN seat numbers from 1 to 10. [Easy]
// ==================================================================
{
  // Concept:
  // Jo number 2 se divide hokar 0 remainder de (`num % 2 === 0`), woh EVEN hota hai.

  // Solution:
  for (let seat = 1; seat <= 10; seat++) {
    if (seat % 2 === 0) {
      console.log("Even seat:", seat);
    }
  }

  // Output:
  // Even seat: 2
  // Even seat: 4
  // Even seat: 6
  // Even seat: 8
  // Even seat: 10

  // Explanation:
  // 1. Loop 1 se 10 tak har seat number check karta hai.
  // 2. `seat % 2 === 0` sirf even numbers (2, 4, 6, 8, 10) ke liye true hota hai.
  // 3. Sirf wahi numbers print hote hain.

  // Common Mistake:
  // `seat % 2 = 0` likh dena — comparison ke liye hamesha `===` lagate hain, `=` nahi.
}

// ==================================================================
// Q29: Print only ODD order tokens from 1 to 9. [Easy]
// ==================================================================
{
  // Concept:
  // Jo number 2 se divide hone par 0 remainder NA de (`num % 2 !== 0`), woh ODD hota hai.

  // Solution:
  for (let token = 1; token <= 9; token++) {
    if (token % 2 !== 0) {
      console.log("Odd token:", token);
    }
  }

  // Output:
  // Odd token: 1
  // Odd token: 3
  // Odd token: 5
  // Odd token: 7
  // Odd token: 9

  // Explanation:
  // 1. Loop 1 se 9 tak chalta hai.
  // 2. `token % 2 !== 0` odd numbers (1, 3, 5, 7, 9) par true hota hai.
  // 3. Sirf odd tokens print hote hain.

  // Common Mistake:
  // `token % 2 === 1` negative numbers par fail ho sakta hai, isliye `token % 2 !== 0` zyada safe habit hai.
}

// ==================================================================
// Q30: Count how many even numbers exist between 1 and 20. [Easy]
// ==================================================================
{
  // Concept:
  // Loop ke bahar ek `count` variable 0 se start karke har match par `count++` karte hain.

  // Solution:
  let evenCount = 0; // counter variable loop ke bahar rakha

  for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
      evenCount++; // jab bhi even mile, count 1 badha do
    }
  }

  console.log("Total even numbers (1 to 20):", evenCount);

  // Output: Total even numbers (1 to 20): 10

  // Explanation:
  // 1. `evenCount` ko loop se pehle 0 set kiya.
  // 2. Loop 1 se 20 tak chala aur har even number par `evenCount` 1 badh gaya.
  // 3. Loop khatam hone ke baad final count (10) print kiya.

  // Common Mistake:
  // `let evenCount = 0` ko loop ke ANDAR likh dena — aisa karne par har round mein count wapas 0 ho jaata hai!
}

// ==================================================================
// Q31: Calculate total loyalty points earned across 5 days (10 points each day). [Easy]
// ==================================================================
{
  // Concept:
  // Accumulator pattern: ek `total` variable 0 se start karke har step par `+=` se jodte jao.

  // Solution:
  let totalPoints = 0;

  for (let day = 1; day <= 5; day++) {
    totalPoints += 10; // har din 10 points add hue
  }

  console.log("Total loyalty points:", totalPoints);

  // Output: Total loyalty points: 50

  // Explanation:
  // 1. `totalPoints` 0 se shuru hua.
  // 2. 5 din tak loop chala aur har baar `totalPoints += 10` ne 10 add kiya (10, 20, 30, 40, 50).
  // 3. Final output 50 print hua.

  // Common Mistake:
  // `totalPoints = 10;` likh dena `totalPoints += 10;` ki jagah — `=` purani value hata deta hai, jodta nahi.
}

// ==================================================================
// Q32: Print prices in steps of 100 from 100 to 500 using `+= 100`. [Easy]
// ==================================================================
{
  // Concept:
  // Loop sirf 1-1 se nahi, balki `+=` use karke kisi bhi step (jaise +2, +5, +100) se chal sakta hai.

  // Solution:
  for (let price = 100; price <= 500; price += 100) {
    console.log("Price filter: Rs." + price);
  }

  // Output:
  // Price filter: Rs.100
  // Price filter: Rs.200
  // Price filter: Rs.300
  // Price filter: Rs.400
  // Price filter: Rs.500

  // Explanation:
  // 1. `price` 100 se start hua.
  // 2. Har round ke baad `price += 100` se value 100 badh gayi (100, 200, 300, 400, 500).
  // 3. 600 hone par `price <= 500` false hua aur loop ruk gaya.

  // Common Mistake:
  // `price + 100` likh dena `price += 100` ki jagah — bina `=` ke `price` kabhi update nahi hota aur infinite loop ban jaata hai!
}

// ==================================================================
// Q33: Understand difference between `count++` (post) and `++count` (pre). [Medium]
// ==================================================================
{
  // Concept:
  // `x++` pehle purani value deta hai phir 1 badhata hai; `++x` pehle 1 badhata hai phir nayi value deta hai.

  // Solution:
  let viewsA = 10;
  let shownA = viewsA++; // pehle 10 mila, phir viewsA 11 hua

  let viewsB = 10;
  let shownB = ++viewsB; // pehle viewsB 11 hua, phir 11 mila

  console.log("Post (viewsA++): shown =", shownA, "| now =", viewsA);
  console.log("Pre  (++viewsB): shown =", shownB, "| now =", viewsB);

  // Output:
  // Post (viewsA++): shown = 10 | now = 11
  // Pre  (++viewsB): shown = 11 | now = 11

  // Explanation:
  // 1. `viewsA++` ne `shownA` ko purani value 10 di, aur uske baad `viewsA` 11 bana.
  // 2. `++viewsB` ne pehle `viewsB` ko 11 banaya, aur phir `shownB` ko 11 diya.
  // 3. Dono cases mein end mein variable 11 hi ho jaata hai, fark sirf return hone wali value mein hai.

  // Common Mistake:
  // Dono ka result same samajh lena jab unhe kisi variable mein store ya `console.log` kiya ja raha ho.
}

// ==================================================================
// Q34: Label each order from 1 to 6 as "Express (Even)" or "Standard (Odd)". [Easy]
// ==================================================================
{
  // Concept:
  // `for` loop ke andar `if / else` lagakar har item ke liye alag decision liya ja sakta hai.

  // Solution:
  for (let order = 1; order <= 6; order++) {
    if (order % 2 === 0) {
      console.log("Order " + order + ": Express");
    } else {
      console.log("Order " + order + ": Standard");
    }
  }

  // Output:
  // Order 1: Standard
  // Order 2: Express
  // Order 3: Standard
  // Order 4: Express
  // Order 5: Standard
  // Order 6: Express

  // Explanation:
  // 1. Loop 1 se 6 tak har order number par chalta hai.
  // 2. Even order numbers (2, 4, 6) par "Express" print hota hai.
  // 3. Odd order numbers (1, 3, 5) par `else` chal kar "Standard" print karta hai.

  // Common Mistake:
  // `if` ke bahar print statement likh dena jisse har order 2 baar print hone lage.
}
