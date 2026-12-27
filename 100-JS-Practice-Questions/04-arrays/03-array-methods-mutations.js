/*
=====================================================================
  SECTION 4: ARRAYS — push, pop, shift, unshift, slice & splice (Q92 to Q100)
=====================================================================
  Topics covered:
  - End operations: `push()` (add at end), `pop()` (remove from end)
  - Start operations: `unshift()` (add at start), `shift()` (remove from start)
  - `slice(start, end)` -> NON-MUTATING (returns a copy; original stays safe!)
  - `splice(start, deleteCount, ...items)` -> MUTATING (edits original directly!)
  - Real-world patterns: Stack (Undo history), Queue (Waiting line), Safe cloning

  Run this file:
    node 100-JS-Practice-Questions/04-arrays/03-array-methods-mutations.js
=====================================================================
*/

// ------------------------------------------------------------------
// Q92: Use `push()` and `pop()` to simulate a simple "Undo" history (Stack / LIFO).
// ------------------------------------------------------------------
{
  const actions = [];

  // `push()` adds to the END and returns the new length
  actions.push("Typed 'Hello'");
  actions.push("Made text bold");
  actions.push("Deleted paragraph");

  // `pop()` removes & returns the LAST item (Last-In, First-Out)
  const undoneAction = actions.pop();

  console.log("Q92 (push & pop / undo):", { undoneAction, remaining: actions });
}

// ------------------------------------------------------------------
// Q93: Use `push()` and `shift()` to simulate a ticket counter line (Queue / FIFO).
// ------------------------------------------------------------------
{
  const queue = ["Aarav", "Meera", "Kabir"];

  // New person joins at the back
  queue.push("Neha");

  // Person at the front gets served first (`shift()` removes & returns index 0)
  const servedPerson = queue.shift();

  console.log("Q93 (queue with push & shift):", { servedPerson, waitingLine: queue });
  // PERFORMANCE TIP: `shift()`/`unshift()` have to re-index EVERY remaining item (O(n)),
  // whereas `push()`/`pop()` only touch the end (O(1)).
}

// ------------------------------------------------------------------
// Q94: Use `unshift()` to add urgent tasks to the VERY FRONT of a to-do list.
// ------------------------------------------------------------------
{
  const todos = ["Clean desk", "Reply to emails"];

  // `unshift()` inserts at index 0 (and returns the new array length)
  const newLength = todos.unshift("Fix production bug");

  console.log("Q94 (unshift):", { newLength, todos });
}

// ------------------------------------------------------------------
// Q95: Rotate an array right by 1 position using `pop()` and `unshift()`.
//      Example: [1, 2, 3, 4, 5] -> [5, 1, 2, 3, 4]
// ------------------------------------------------------------------
{
  const nums = [1, 2, 3, 4, 5];

  // Take the last item off the end and put it at the very front!
  const lastElement = nums.pop();
  nums.unshift(lastElement);

  console.log("Q95 (rotated right by 1):", nums);
}

// ------------------------------------------------------------------
// Q96: Use `slice(start, end)` to extract a sub-array WITHOUT changing the original.
// ------------------------------------------------------------------
{
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  // `slice(start, end)` includes `start`, EXCLUDES `end`!
  // So slice(1, 4) grabs indices 1, 2, 3 -> ["Feb", "Mar", "Apr"].
  const springSlice = months.slice(1, 4);

  // Negative index works too: `slice(-2)` grabs the last 2 items!
  const lastTwo = months.slice(-2);

  console.log("Q96 (slice is non-mutating):", {
    springSlice,
    lastTwo,
    originalStillIntact: months,
  });
}

// ------------------------------------------------------------------
// Q97: Use `splice()` to REMOVE 2 elements from the middle of an array.
// ------------------------------------------------------------------
{
  const playlist = ["Song A", "Song B", "Bad Song 1", "Bad Song 2", "Song C"];

  // Syntax: array.splice(startIndex, howManyToDelete)
  // Start at index 2, delete 2 items. `splice` returns the removed items!
  const removed = playlist.splice(2, 2);

  console.log("Q97 (splice remove):", { removed, updatedPlaylist: playlist });
}

// ------------------------------------------------------------------
// Q98: Use `splice()` to INSERT elements in the middle WITHOUT deleting anything.
// ------------------------------------------------------------------
{
  const steps = ["Plan", "Code", "Deploy"];

  // Start at index 2, delete 0 items, insert "Test" and "Review" before "Deploy"
  steps.splice(2, 0, "Test", "Review");

  console.log("Q98 (splice insert):", steps);
}

// ------------------------------------------------------------------
// Q99: Use `splice()` to REPLACE an item in an array.
// ------------------------------------------------------------------
{
  const frameworks = ["React", "Angular", "Svelte"];

  // At index 1, delete 1 item ("Angular") and put "Vue" in its place
  frameworks.splice(1, 1, "Vue");

  console.log("Q99 (splice replace):", frameworks);
}

// ------------------------------------------------------------------
// Q100: INTERVIEW CLASSIC — `slice()` vs `splice()` + Safe Array Copying!
//       Show why `const copy = original` is dangerous, and how `slice()`
//       (or `[...original]`) protects the original array from mutation.
// ------------------------------------------------------------------
{
  const original = [10, 20, 30, 40, 50];

  // DANGEROUS MISTAKE: `const sameRef = original;` does NOT make a copy!
  // Both variables point to the exact same array in memory.

  // SAFE COPY #1: `original.slice()` with no arguments makes a shallow copy!
  // SAFE COPY #2 (ES6): `[...original]` (spread operator) also makes a shallow copy.
  const safeCopy = original.slice();

  // Now we can `splice` the copy freely without hurting `original`!
  const splicedOut = safeCopy.splice(1, 3); // removes 20, 30, 40 from safeCopy

  console.log("Q100 (slice vs splice & safe copy):", {
    originalUntouched: original, // Still [10, 20, 30, 40, 50]
    safeCopyAfterSplice: safeCopy, // [10, 50]
    splicedOut, // [20, 30, 40]
  });
}
