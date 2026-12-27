/*
=====================================================================
  CHAPTER 4: ARRAYS
  Topic 3: push(), pop(), shift(), unshift(), slice() & splice() (Q92 to Q100)
  Level: Medium -> Challenging
=====================================================================
  Run this file:
    node 100-JS-Solved-Beginner/04-arrays/03-push-pop-shift-unshift-slice-splice.js
=====================================================================
*/

// ==================================================================
// Q92: Add new products to the END of a shopping cart using `push()`. [Easy]
// ==================================================================
{
  // Concept:
  // `push()` array ke END (last) mein ek ya zyada items add karta hai aur original array ko change karta hai.

  // Solution:
  const cart = ["Book", "Pen"];

  cart.push("Notebook");       // end mein 1 item add hua
  cart.push("Marker", "Tape"); // ek saath multiple items bhi add kar sakte hain

  console.log("Updated cart:", cart);

  // Output: Updated cart: [ 'Book', 'Pen', 'Notebook', 'Marker', 'Tape' ]

  // Explanation:
  // 1. Pehle `cart` mein 2 items the.
  // 2. `cart.push("Notebook")` ne end mein `"Notebook"` joda.
  // 3. `cart.push("Marker", "Tape")` ne end mein 2 aur items jod diye.

  // Common Mistake:
  // `const newCart = cart.push("Bag");` — `push()` naya array nahi balki nayi LENGTH (number) return karta hai!
}

// ==================================================================
// Q93: Remove the LAST added item from a cart (Undo) using `pop()`. [Easy]
// ==================================================================
{
  // Concept:
  // `pop()` array ke END se aakhiri item hata deta hai aur us hataye hue item ko return karta hai.

  // Solution:
  const cart = ["Shirt", "Jeans", "Hat"];

  const removedItem = cart.pop(); // "Hat" hat kar `removedItem` mein aaya

  console.log("Removed item:", removedItem);
  console.log("Cart now:", cart);

  // Output:
  // Removed item: Hat
  // Cart now: [ 'Shirt', 'Jeans' ]

  // Explanation:
  // 1. `cart.pop()` ne last item `"Hat"` ko array se nikala.
  // 2. Humne us removed item ko `removedItem` mein store karke print kiya.
  // 3. Ab `cart` mein sirf `["Shirt", "Jeans"]` bache.

  // Common Mistake:
  // `cart.pop("Shirt")` ke andar item ka naam pass karna — `pop()` koi argument nahi leta, woh hamesha sirf LAST item hatata hai.
}

// ==================================================================
// Q94: Add an urgent order to the VERY FRONT of the queue using `unshift()`. [Easy]
// ==================================================================
{
  // Concept:
  // `unshift()` array ke START (index 0) mein naya item add karta hai aur baaki sabko 1 step aage khiska deta hai.

  // Solution:
  const orderQueue = ["Order #2", "Order #3"];

  orderQueue.unshift("VIP Order #1"); // index 0 par add hua

  console.log("Order queue:", orderQueue);

  // Output: Order queue: [ 'VIP Order #1', 'Order #2', 'Order #3' ]

  // Explanation:
  // 1. Shuru mein `"Order #2"` index 0 par tha.
  // 2. `unshift("VIP Order #1")` ne VIP order ko index 0 par daal diya.
  // 3. Baaki orders index 1 aur 2 par shift ho gaye.

  // Common Mistake:
  // `shift` aur `unshift` ke naam mein confuse hona — trick: chhota naam `shift` = hatao (array chhota), bada naam `unshift` = daalo (array bada)!
}

// ==================================================================
// Q95: Process and remove the FIRST waiting customer in a line using `shift()`. [Easy]
// ==================================================================
{
  // Concept:
  // `shift()` array ke START (index 0) se pehla item hata kar usse return karta hai.

  // Solution:
  const waitingLine = ["Amit", "Sonia", "Dev"];

  const nextCustomer = waitingLine.shift(); // "Amit" ko serve karke line se hataya

  console.log("Now serving:", nextCustomer);
  console.log("Still waiting:", waitingLine);

  // Output:
  // Now serving: Amit
  // Still waiting: [ 'Sonia', 'Dev' ]

  // Explanation:
  // 1. `waitingLine.shift()` ne index 0 wala customer `"Amit"` nikal kar `nextCustomer` mein diya.
  // 2. Ab `"Sonia"` naye index 0 par aa gayi.
  // 3. Queue (line) banane ke liye `push()` (peeche jodo) + `shift()` (aage se nikalo) best combo hai!

  // Common Mistake:
  // Queue ke liye `pop()` use kar lena — `pop()` peeche wale ko nikalta hai, pehle wale ko nahi.
}

// ==================================================================
// Q96: Get the top 3 trending products WITHOUT changing the main list using `slice()`. [Medium]
// ==================================================================
{
  // Concept:
  // `slice(start, end)` array ka ek tukda copy karke NAYA array deta hai. Original array bilkul change NAHI hota!
  // Rule: `start` index included hota hai, `end` index EXCLUDED hota hai.

  // Solution:
  const allProducts = ["Phone", "Watch", "Earbuds", "Laptop", "Tablet"];

  // Index 0, 1, 2 copy honge (index 3 "Laptop" included nahi hoga)
  const topThree = allProducts.slice(0, 3);

  console.log("Top 3:", topThree);
  console.log("Original list untouched:", allProducts);

  // Output:
  // Top 3: [ 'Phone', 'Watch', 'Earbuds' ]
  // Original list untouched: [ 'Phone', 'Watch', 'Earbuds', 'Laptop', 'Tablet' ]

  // Explanation:
  // 1. `allProducts.slice(0, 3)` ne index 0, 1, aur 2 ka ek naya array banaya.
  // 2. `end` index (3) kabhi include nahi hota.
  // 3. Original `allProducts` mein abhi bhi saare 5 items safely maujood hain.

  // Common Mistake:
  // `slice(0, 3)` se 4 items (0, 1, 2, 3) expect karna — `end` index hamesha exclude hota hai!
}

// ==================================================================
// Q97: Remove 2 out-of-stock items from the middle of a cart using `splice()`. [Medium]
// ==================================================================
{
  // Concept:
  // `splice(startIndex, deleteCount)` original array ko DIRECTLY edit (mutate) karta hai.

  // Solution:
  const cart = ["Milk", "Broken Egg", "Old Bread", "Butter", "Jam"];

  // Index 1 se start karke 2 items delete kiye ("Broken Egg", "Old Bread")
  const deletedItems = cart.splice(1, 2);

  console.log("Deleted:", deletedItems);
  console.log("Updated cart:", cart);

  // Output:
  // Deleted: [ 'Broken Egg', 'Old Bread' ]
  // Updated cart: [ 'Milk', 'Butter', 'Jam' ]

  // Explanation:
  // 1. First argument `1` batata hai kis index se shuru karna hai.
  // 2. Second argument `2` batata hai kitne items delete karne hain.
  // 3. `splice()` delete kiye gaye items ka array return karta hai aur original `cart` ko update kar deta hai.

  // Common Mistake:
  // `splice(1, 2)` ko "index 1 se index 2 tak" samajh lena — `splice` mein doosra number END INDEX nahi, balki DELETE COUNT hota hai!
}

// ==================================================================
// Q98: Insert a new checkout step in the middle WITHOUT deleting anything using `splice()`. [Medium]
// ==================================================================
{
  // Concept:
  // `splice(startIndex, 0, newItem)` mein `deleteCount = 0` rakhne par kuch delete nahi hota, sirf naya item beech mein insert ho jaata hai!

  // Solution:
  const checkoutSteps = ["Cart", "Payment", "Confirmation"];

  // Index 1 par 0 items delete karo, aur "Address" insert karo
  checkoutSteps.splice(1, 0, "Address");

  console.log("Checkout steps:", checkoutSteps);

  // Output: Checkout steps: [ 'Cart', 'Address', 'Payment', 'Confirmation' ]

  // Explanation:
  // 1. Index 1 par `"Payment"` tha.
  // 2. `splice(1, 0, "Address")` ne kuch delete nahi kiya (`0`), aur `"Address"` ko index 1 par daal diya.
  // 3. `"Payment"` aur `"Confirmation"` aage khisak gaye.

  // Common Mistake:
  // Beech ka `0` (deleteCount) bhool jaana (`splice(1, "Address")`) — usse insertion kaam nahi karega!
}

// ==================================================================
// Q99: Replace 1 wrong item in a shopping cart using `splice()`. [Challenging]
// ==================================================================
{
  // Concept:
  // `splice(index, 1, replacementItem)` ek hi line mein purane item ko hata kar uski jagah naya item rakh deta hai.

  // Solution:
  const cart = ["Phone", "Blue Cover", "Charger"];

  // Index 1 par 1 item ("Blue Cover") delete karo aur "Black Cover" rakho
  cart.splice(1, 1, "Black Cover");

  console.log("Updated cart:", cart);

  // Output: Updated cart: [ 'Phone', 'Black Cover', 'Charger' ]

  // Explanation:
  // 1. Index 1 par `"Blue Cover"` tha.
  // 2. `splice(1, 1, "Black Cover")` ne 1 item delete kiya aur usi jagah `"Black Cover"` insert kar diya.
  // 3. Cart ki length abhi bhi 3 hi rahi, bas item replace ho gaya.

  // Common Mistake:
  // `splice(1, 0, "Black Cover")` likh dena — usse `"Blue Cover"` delete nahi hoga aur dono covers cart mein reh jayenge!
}

// ==================================================================
// Q100: Debugging Example — Fix accidental original array mutation (`slice()` vs `splice()`). [Challenging]
// ==================================================================
{
  // Concept:
  // Sabse popular interview + beginner bug: original list ko bina backup liye `splice()` se tod dena!
  // `arr.slice()` (bina arguments ke) array ki ek safe COPY bana deta hai.

  // Buggy code (kya galat tha):
  // const mainCatalog = ["Shoes", "Bag", "Watch", "Cap"];
  // const featured = mainCatalog.splice(0, 2); // BUG: mainCatalog se Shoes aur Bag gayab ho gaye!

  // Solution:
  const mainCatalog = ["Shoes", "Bag", "Watch", "Cap"];

  // Fix 1: Sirf portion chahiye toh `slice()` use karo — original safe rahega!
  const featured = mainCatalog.slice(0, 2);

  // Fix 2: Agar `splice()` karna hi hai, toh pehle `slice()` se ek safe copy bana lo
  const editableCopy = mainCatalog.slice();
  editableCopy.splice(2, 1); // copy mein se "Watch" hataya

  console.log("Featured (slice):", featured);
  console.log("Editable copy after splice:", editableCopy);
  console.log("Main catalog still safe:", mainCatalog);

  // Output:
  // Featured (slice): [ 'Shoes', 'Bag' ]
  // Editable copy after splice: [ 'Shoes', 'Bag', 'Cap' ]
  // Main catalog still safe: [ 'Shoes', 'Bag', 'Watch', 'Cap' ]

  // Explanation:
  // 1. `slice(0, 2)` ne original `mainCatalog` ko chhue bina `["Shoes", "Bag"]` de diya.
  // 2. `mainCatalog.slice()` ne poori array ki alag copy banayi taaki `splice` sirf copy par chale.
  // 3. Yaad rakhne ka golden rule: `slice()` = SAFE copy (no mutation), `splice()` = SURGERY (changes original).

  // Common Mistake:
  // `const editableCopy = mainCatalog;` ko copy samajh lena — usse dono variables ek hi array ko point karte hain, aur `editableCopy.splice(...)` karne par `mainCatalog` bhi kharab ho jaata hai!
}
