# 100 Solved JavaScript Practice Questions

All 100 questions are written in clean, human-style JavaScript with inline comments explaining **why** each approach works, common **interview traps**, and **new concepts** you'll use as you grow.

## Folder Structure

| Section | Folder & Files | Questions | Topics |
| --- | --- | --- | --- |
| **1. JS Basics** | `01-js-basics/01-variables-and-datatypes.js` | Q1 – Q7 | `let`, `const`, `var`, primitives, `typeof`, `null` vs `undefined`, `NaN` |
| | `01-js-basics/02-type-conversion-and-operators.js` | Q8 – Q15 | Explicit/implicit conversion, arithmetic, `==` vs `===`, `&&`, `\|\|`, `!` |
| | `01-js-basics/03-conditionals-and-truthy-falsy.js` | Q16 – Q25 | `if / else if / else`, all falsy values, `\|\|` vs `??`, real-world branching |
| **2. Loops** | `02-loops/01-for-loop-and-even-odd.js` | Q26 – Q34 | `for` loop, `i++`/`++i`/`i--`, even/odd, tables, FizzBuzz, prime check |
| | `02-loops/02-while-and-do-while.js` | Q35 – Q42 | `while`, `do...while`, digit problems, reverse number, palindrome, factorial, Fibonacci |
| | `02-loops/03-patterns-and-infinite-debug.js` | Q43 – Q50 | `continue`, `break`, nested patterns, reverse string, infinite loop debugging |
| **3. Functions** | `03-functions/01-declarations-params-return.js` | Q51 – Q59 | Declarations, params vs args, `return` vs `console.log`, early return, default & rest params |
| | `03-functions/02-expressions-arrows-and-scope.js` | Q60 – Q67 | Function expressions, arrow functions, hoisting, block/function/lexical scope, closure intro |
| | `03-functions/03-callbacks-and-hof.js` | Q68 – Q75 | Callbacks, HOFs, custom `forEach`/`map`/`filter`, functions returning functions |
| **4. Arrays** | `04-arrays/01-creation-access-and-traversal.js` | Q76 – Q83 | Creation, `Array.isArray`, indexing, `const` arrays, forward/reverse traversal, two-pointer |
| | `04-arrays/02-arrays-with-conditions.js` | Q84 – Q91 | Even/odd split, min/max, second largest, linear search, frequency, dedupe, sorted check |
| | `04-arrays/03-array-methods-mutations.js` | Q92 – Q100 | `push`, `pop`, `shift`, `unshift`, `slice` vs `splice`, safe array copying |

## How to Run Any File

Run any single file from the project root:

```bash
node 100-JS-Practice-Questions/01-js-basics/01-variables-and-datatypes.js
node 100-JS-Practice-Questions/02-loops/01-for-loop-and-even-odd.js
node 100-JS-Practice-Questions/03-functions/03-callbacks-and-hof.js
node 100-JS-Practice-Questions/04-arrays/03-array-methods-mutations.js
```

Auto-rerun a file every time you edit & save it:

```bash
node --watch 100-JS-Practice-Questions/04-arrays/03-array-methods-mutations.js
```
