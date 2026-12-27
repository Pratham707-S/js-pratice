/*
=====================================================================
  CHAPTER 3: FUNCTIONS
  Topic 1: Declarations, Parameters, Return & Defaults (Q51 to Q59)
  Level: Easy
=====================================================================
  Run this file:
    node 100-JS-Solved-Beginner/03-functions/01-declarations-params-and-return.js
=====================================================================
*/

// ==================================================================
// Q51: Create and call a simple function that prints a store welcome message. [Easy]
// ==================================================================
{
  // Concept:
  // Function ek reusable code block hota hai — ek baar likho, jitni baar chahe call karo.

  // Solution:
  function showWelcome() {
    console.log("Welcome to ShopEasy!");
  }

  // Function tab tak nahi chalta jab tak hum usse `()` lagakar call na karein
  showWelcome();
  showWelcome();

  // Output:
  // Welcome to ShopEasy!
  // Welcome to ShopEasy!

  // Explanation:
  // 1. `function showWelcome()` se function define (declare) kiya.
  // 2. `showWelcome()` likh kar humne usse 2 baar call kiya.
  // 3. Har call par message print hua bina code repeat kiye.

  // Common Mistake:
  // Function bana kar usse call karna bhool jaana — bina `showWelcome()` ke kuch print nahi hoga.
}

// ==================================================================
// Q52: Greet a logged-in user by name using a parameter and argument. [Easy]
// ==================================================================
{
  // Concept:
  // Parameter function ke definition mein placeholder hota hai; Argument woh actual value hoti hai jo call karte waqt bhejte hain.

  // Solution:
  function greetUser(userName) { // `userName` parameter hai
    console.log("Hello, " + userName + "! Ready to shop?");
  }

  greetUser("Aarav"); // "Aarav" argument hai
  greetUser("Meera"); // "Meera" argument hai

  // Output:
  // Hello, Aarav! Ready to shop?
  // Hello, Meera! Ready to shop?

  // Explanation:
  // 1. Pehli call mein `userName` ki value "Aarav" bani.
  // 2. Doosri call mein wahi function "Meera" ke liye chala.
  // 3. Parameters ki wajah se ek hi function alag-alag users ke liye kaam karta hai.

  // Common Mistake:
  // Call karte waqt argument na bhejna (`greetUser()`) — aisa karne par `userName` `undefined` ban jaata hai.
}

// ==================================================================
// Q53: Calculate a product total using two parameters (`price` and `quantity`) and `return`. [Easy]
// ==================================================================
{
  // Concept:
  // `return` function ke andar ka result bahar wapas bhejta hai taaki hum usse kisi variable mein store ya aage use kar sakein.

  // Solution:
  function getItemTotal(price, quantity) {
    const total = price * quantity;
    return total; // result bahar bheja
  }

  const shirtTotal = getItemTotal(600, 2); // 1200 wapas aaya
  const finalBill = shirtTotal + 50;       // returned value mein delivery fee jodi

  console.log("Shirt total:", shirtTotal);
  console.log("Final bill with delivery:", finalBill);

  // Output:
  // Shirt total: 1200
  // Final bill with delivery: 1250

  // Explanation:
  // 1. `getItemTotal(600, 2)` ne `600 * 2 = 1200` calculate karke return kiya.
  // 2. Returned value `shirtTotal` mein save hui.
  // 3. Phir humne usme 50 add karke `finalBill` (1250) banaya.

  // Common Mistake:
  // `return` ki jagah sirf `console.log(total)` likh dena — tab `shirtTotal` `undefined` hoga aur `+ 50` karne par `NaN` aayega!
}

// ==================================================================
// Q54: Check if a customer qualifies for free delivery and return `true` or `false`. [Easy]
// ==================================================================
{
  // Concept:
  // Functions boolean (`true` ya `false`) bhi return kar sakte hain jo `if` conditions mein bahut useful hota hai.

  // Solution:
  function isFreeDelivery(cartAmount) {
    return cartAmount >= 500;
  }

  console.log("Cart 650 free delivery?", isFreeDelivery(650));
  console.log("Cart 300 free delivery?", isFreeDelivery(300));

  // Output:
  // Cart 650 free delivery? true
  // Cart 300 free delivery? false

  // Explanation:
  // 1. `cartAmount >= 500` khud hi `true` ya `false` ban jaata hai.
  // 2. 650 ke liye `true` return hua, 300 ke liye `false`.
  // 3. Aise chhote boolean functions code ko bahut clean bana dete hain.

  // Common Mistake:
  // `return` ke baad koi aur code likhna — `return` chalte hi function wahin band ho jaata hai, uske neeche ki lines kabhi nahi chalti.
}

// ==================================================================
// Q55: Use EARLY RETURN to reject an invalid quantity before calculating bill. [Medium]
// ==================================================================
{
  // Concept:
  // Early return matlab: agar input galat ho, toh function ke shuru mein hi `return` karke bahar nikal jao!

  // Solution:
  function calculateOrder(price, quantity) {
    if (quantity <= 0) {
      return "Invalid quantity! Must be at least 1."; // yahin se wapas!
    }

    return price * quantity; // yeh tabhi chalega jab quantity valid ho
  }

  console.log("Valid order:", calculateOrder(250, 3));
  console.log("Invalid order:", calculateOrder(250, 0));

  // Output:
  // Valid order: 750
  // Invalid order: Invalid quantity! Must be at least 1.

  // Explanation:
  // 1. Pehli call mein `quantity` 3 hai -> `if` skip hua -> `250 * 3 = 750` return hua.
  // 2. Doosri call mein `quantity` 0 hai -> `if` true hua -> error message return hokar function wahin ruk gaya.
  // 3. Early return se faltu ka `else` nesting nahi karna padta.

  // Common Mistake:
  // Early return ke bina `if` mein error print karna aur phir bhi neeche galat calculation chalne dena.
}

// ==================================================================
// Q56: Validate user login using multiple early returns. [Medium]
// ==================================================================
{
  // Concept:
  // Multiple early returns step-by-step checks karne ka sabse clean aur readable tareeka hai.

  // Solution:
  function checkLogin(email, password) {
    if (!email) {
      return "Email is required.";
    }
    if (!password) {
      return "Password is required.";
    }
    if (password.length < 6) {
      return "Password is too short.";
    }

    return "Login inputs look good!";
  }

  console.log(checkLogin("", "123456"));
  console.log(checkLogin("ram@mail.com", "123"));
  console.log(checkLogin("ram@mail.com", "secret123"));

  // Output:
  // Email is required.
  // Password is too short.
  // Login inputs look good!

  // Explanation:
  // 1. Pehla check: email khali toh nahi? Agar hai, yahin se return.
  // 2. Doosra check: password khali toh nahi?
  // 3. Teesra check: password 6 characters se chhota toh nahi?
  // 4. Saare checks pass hone par hi last line "Login inputs look good!" return hoti hai.

  // Common Mistake:
  // Har `if` ko dusre `if` ke andar ghusa kar complex nested code bana dena jab simple early returns kaam kar sakte hain.
}

// ==================================================================
// Q57: Use DEFAULT PARAMETERS to greet a guest when no name is passed. [Easy]
// ==================================================================
{
  // Concept:
  // Default parameter (`param = defaultValue`) tab use hota hai jab caller koi argument pass na kare.

  // Solution:
  function welcomeCustomer(name = "Guest") {
    return "Welcome, " + name + "!";
  }

  console.log(welcomeCustomer("Kiran")); // argument diya -> "Kiran"
  console.log(welcomeCustomer());        // kuch nahi diya -> default "Guest"

  // Output:
  // Welcome, Kiran!
  // Welcome, Guest!

  // Explanation:
  // 1. Jab `"Kiran"` pass kiya, toh `name` ki value `"Kiran"` bani.
  // 2. Jab `welcomeCustomer()` khali call kiya, toh `name` `undefined` banne ki bajay `"Guest"` ban gaya.
  // 3. Isse user ko kabhi "Welcome, undefined!" jaisa ajeeb message nahi dikhta.

  // Common Mistake:
  // Sochna ki default parameter tab bhi chalega jab empty string `""` bhejein — default SIRF tab chalta hai jab value missing ya `undefined` ho!
}

// ==================================================================
// Q58: Apply a default Rs.50 delivery fee unless a custom fee is passed. [Medium]
// ==================================================================
{
  // Concept:
  // Hum ek function mein kuch normal parameters aur kuch default parameters ek saath rakh sakte hain.

  // Solution:
  function getPayableAmount(cartTotal, deliveryFee = 50) {
    return cartTotal + deliveryFee;
  }

  console.log("Standard delivery:", getPayableAmount(400));    // 400 + 50
  console.log("Free delivery promo:", getPayableAmount(400, 0)); // 400 + 0

  // Output:
  // Standard delivery: 450
  // Free delivery promo: 400

  // Explanation:
  // 1. Pehli call mein `deliveryFee` nahi diya, toh default 50 add hua -> 450.
  // 2. Doosri call mein `0` pass kiya -> `0` undefined nahi hai, isliye 0 hi use hua -> 400.
  // 3. Default parameters hamesha right side (last) mein rakhne chahiye.

  // Common Mistake:
  // Default parameter ko pehle rakh dena (`function fn(deliveryFee = 50, cartTotal)`) — phir ek argument dene par woh `cartTotal` mein nahi balki `deliveryFee` mein chala jaata hai!
}

// ==================================================================
// Q59: Debugging Example — Fix a function that returned `undefined` by mistake. [Medium]
// ==================================================================
{
  // Concept:
  // Agar function mein `return` likhna bhool jaao, toh JavaScript automatically `undefined` return karta hai.

  // Buggy code (kya galat tha):
  // function applyCoupon(bill, discount) {
  //   const finalPrice = bill - discount;
  //   // BUG: `return finalPrice;` likhna bhool gaye!
  // }
  // const toPay = applyCoupon(1000, 200); // `undefined` mila!

  // Solution:
  function applyCoupon(bill, discount) {
    const finalPrice = bill - discount;
    return finalPrice; // Fix: calculated value wapas return ki
  }

  const toPay = applyCoupon(1000, 200);
  console.log("Amount to pay:", toPay);

  // Output: Amount to pay: 800

  // Explanation:
  // 1. Purane code mein `finalPrice` calculate toh hua, par bahar return nahi kiya gaya.
  // 2. Isliye `toPay` ke andar `undefined` store ho raha tha.
  // 3. `return finalPrice;` add karte hi `toPay` ko sahi value 800 mil gayi.

  // Common Mistake:
  // Function ke andar variable bana kar samajhna ki woh apne aap bahar mil jayega — bahar bhejne ke liye `return` zaroori hai.
}
