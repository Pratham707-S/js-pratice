/*
=====================================================================
  CHAPTER 4: ARRAYS
  Topic 1: Creation, Indexing, Length, Access, Update & Traversal (Q76 to Q83)
  Level: Easy
=====================================================================
  Run this file:
    node 100-JS-Solved-Beginner/04-arrays/01-creation-access-and-traversal.js
=====================================================================
*/

// ==================================================================
// Q76: Create an array of products and check how many items are in it. [Easy]
// ==================================================================
{
  // Concept:
  // Array ek ordered list hoti hai (`[...]`), aur `.length` usme kitne items hain yeh batata hai.

  // Solution:
  const products = ["Shoes", "Watch", "Backpack", "Cap"];

  console.log("Products:", products);
  console.log("Total products:", products.length);

  // Output:
  // Products: [ 'Shoes', 'Watch', 'Backpack', 'Cap' ]
  // Total products: 4

  // Explanation:
  // 1. Square brackets `[ ]` ke andar 4 product names store kiye.
  // 2. `products.length` ne total count `4` diya.
  // 3. Indexing 0 se start hoti hai (0, 1, 2, 3), par `.length` total items (4) batata hai.

  // Common Mistake:
  // `products.length()` mein `()` laga dena — `.length` ek property hai, function nahi!
}

// ==================================================================
// Q77: Access the first, second, and last product from a shopping cart. [Easy]
// ==================================================================
{
  // Concept:
  // Array indexing 0 se shuru hoti hai. Last item hamesha `arr[arr.length - 1]` par hota hai.

  // Solution:
  const cart = ["Laptop", "Mouse", "Keyboard", "Charger"];

  const firstItem = cart[0];                 // index 0 -> "Laptop"
  const secondItem = cart[1];                // index 1 -> "Mouse"
  const lastItem = cart[cart.length - 1];    // index 4 - 1 = 3 -> "Charger"

  console.log("First:", firstItem);
  console.log("Second:", secondItem);
  console.log("Last:", lastItem);

  // Output:
  // First: Laptop
  // Second: Mouse
  // Last: Charger

  // Explanation:
  // 1. `cart[0]` pehla item deta hai kyunki JS mein counting 0 se shuru hoti hai.
  // 2. `cart[1]` doosra item deta hai.
  // 3. `cart[cart.length - 1]` hamesha last item deta hai, chahe array kitna bhi bada ya chhota ho.

  // Common Mistake:
  // `cart[cart.length]` likh dena — index 4 exist nahi karta, isliye `undefined` aata hai!
}

// ==================================================================
// Q78: Update a product name inside a `const` array using its index. [Easy]
// ==================================================================
{
  // Concept:
  // `const` array ko poora replace nahi kar sakte (`cart = []`), par uske andar ke items index se update kar sakte hain!

  // Solution:
  const cart = ["T-Shirt", "Old Shoes", "Socks"];

  // Index 1 par rakha item update kiya
  cart[1] = "Running Shoes";

  console.log("Updated cart:", cart);

  // Output: Updated cart: [ 'T-Shirt', 'Running Shoes', 'Socks' ]

  // Explanation:
  // 1. Shuru mein index 1 par `"Old Shoes"` tha.
  // 2. `cart[1] = "Running Shoes"` ne us position ki value change kar di.
  // 3. Baaki items (index 0 aur 2) bilkul same rahe.

  // Common Mistake:
  // Index 1 ko pehla item samajh lena — index 1 doosra item hota hai!
}

// ==================================================================
// Q79: Swap the first and last items in an order priority list. [Easy]
// ==================================================================
{
  // Concept:
  // Do items swap karne ke liye ek temporary variable (`temp`) use karte hain taaki pehli value kho na jaaye.

  // Solution:
  const orders = ["Order-A", "Order-B", "Order-C", "Order-D"];
  const lastIndex = orders.length - 1;

  const temp = orders[0];         // "Order-A" ko safely save kiya
  orders[0] = orders[lastIndex];  // last ko first position par rakha
  orders[lastIndex] = temp;       // saved "Order-A" ko last par rakha

  console.log("After swap:", orders);

  // Output: After swap: [ 'Order-D', 'Order-B', 'Order-C', 'Order-A' ]

  // Explanation:
  // 1. `temp` mein `"Order-A"` save kiya.
  // 2. `orders[0]` par `"Order-D"` rakha.
  // 3. `orders[3]` par `temp` (`"Order-A"`) rakh diya.

  // Common Mistake:
  // Bina `temp` ke `orders[0] = orders[3]; orders[3] = orders[0];` kar dena — isse dono jagah `"Order-D"` ban jaata hai!
}

// ==================================================================
// Q80: Traverse a cart FORWARD and print each item with its number (1, 2, 3...). [Easy]
// ==================================================================
{
  // Concept:
  // Forward traversal matlab `i = 0` se `i < arr.length` tak `for` loop chalana.

  // Solution:
  const cart = ["Milk", "Bread", "Eggs"];

  for (let i = 0; i < cart.length; i++) {
    // Users ko 1, 2, 3 dekhna pasand hai, isliye `i + 1` print kiya
    console.log((i + 1) + ". " + cart[i]);
  }

  // Output:
  // 1. Milk
  // 2. Bread
  // 3. Eggs

  // Explanation:
  // 1. `i` 0 se shuru hokar 2 tak chalta hai (`i < 3`).
  // 2. Har round par `cart[i]` current item nikalta hai.
  // 3. `i + 1` se user-friendly numbering (1, 2, 3) dikhti hai.

  // Common Mistake:
  // `i <= cart.length` likh dena — tab last mein `4. undefined` print ho jaata hai!
}

// ==================================================================
// Q81: Calculate the total bill of all product prices in a shopping cart. [Easy]
// ==================================================================
{
  // Concept:
  // Forward traversal + accumulator (`total += prices[i]`) sabse common array pattern hai.

  // Solution:
  const prices = [299, 499, 150, 102];
  let totalBill = 0;

  for (let i = 0; i < prices.length; i++) {
    totalBill += prices[i];
  }

  console.log("Total cart bill: Rs." + totalBill);

  // Output: Total cart bill: Rs.1050

  // Explanation:
  // 1. `totalBill` 0 se start hua.
  // 2. Loop ne har index par jaakar price add kiya: 0 + 299 + 499 + 150 + 102 = 1050.
  // 3. Loop khatam hone par final total print hua.

  // Common Mistake:
  // `totalBill += i;` likh dena `totalBill += prices[i];` ki jagah — `i` sirf index (0, 1, 2, 3) hai, price nahi!
}

// ==================================================================
// Q82: Traverse recent orders in REVERSE order (latest order shown first). [Easy]
// ==================================================================
{
  // Concept:
  // Reverse traversal mein `i = arr.length - 1` (last index) se start karke `i >= 0` tak `i--` chalate hain.

  // Solution:
  const recentOrders = ["Order #101", "Order #102", "Order #103"];

  for (let i = recentOrders.length - 1; i >= 0; i--) {
    console.log("Latest:", recentOrders[i]);
  }

  // Output:
  // Latest: Order #103
  // Latest: Order #102
  // Latest: Order #101

  // Explanation:
  // 1. `i` start hua `3 - 1 = 2` se ("Order #103").
  // 2. Phir `i--` se 1 ("Order #102"), phir 0 ("Order #101").
  // 3. Jab `i` -1 bana, `i >= 0` false hua aur loop ruk gaya.

  // Common Mistake:
  // `i = recentOrders.length` se start karna (pehle `undefined` aayega) ya `i > 0` likhna (index 0 skip ho jayega!).
}

// ==================================================================
// Q83: Create a NEW reversed copy of an array without changing the original. [Medium]
// ==================================================================
{
  // Concept:
  // Reverse loop chalakar har element ko ek naye khali array mein `push()` karte jao.

  // Solution:
  const notifications = ["Joined", "Added address", "Placed order"];
  const newestFirst = [];

  for (let i = notifications.length - 1; i >= 0; i--) {
    newestFirst.push(notifications[i]);
  }

  console.log("Original:", notifications);
  console.log("Newest first:", newestFirst);

  // Output:
  // Original: [ 'Joined', 'Added address', 'Placed order' ]
  // Newest first: [ 'Placed order', 'Added address', 'Joined' ]

  // Explanation:
  // 1. `newestFirst` ek naya empty array banaya.
  // 2. Peeche se aage loop chalaya aur har notification ko `newestFirst` mein `push()` kiya.
  // 3. Original `notifications` array bilkul safe aur unchanged raha!

  // Common Mistake:
  // `newestFirst = notifications` likh kar sochna ki naya array ban gaya — nahi, woh same array ki copy nahi balki wahi reference hota hai.
}
