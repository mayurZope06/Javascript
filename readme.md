# JavaScript: Core Fundamentals to Async, OOP & Internals

A structured repository of runnable JavaScript scripts, browser demos, and reference notes—progressing from setup, syntax, and data structures to DOM manipulation, events, async/Promises, OOP, closures, and V8 internals.

## Topics Covered

### 1. Setup & Core Syntax
- JavaScript fundamentals & local environment setup
- Git & GitHub workflow for JavaScript
- Variables & scoping (`let`, `const`, `var`) — `01_variables.js`
- Data types & ECMA standards — `02_datatypes.js`
- Type conversion & operations — `03_conversionOperation.js`
- String-to-number conversion quirks & strict equality comparisons — `04_comparision.js`
- Data types summary & Stack vs. Heap memory

### 2. Built-in Objects, Collections & Objects
- Strings & string methods — `05_strings.js`
- Numbers & `Math` utilities — `06_nums_and_math.js`
- Dates & time handling — `07_datesinJs.js`
- Arrays & array manipulation (Parts 1 & 2) — `08_arrays.js`, `09_arrays.js`
- Objects in depth, object destructuring & JSON API intro
- Functions, parameters & passing objects/arrays

### 3. Execution Model, Scope & Control Flow
- Global & local scope, scope level & mini hoisting
- `this` binding, arrow functions & IIFE
- Code execution context & call stack
- Control flow & conditionals
- Loops (`for`, `break`, `continue`, `while`, `do...while`)
- Higher-order array loops, `filter`, `map`, and `reduce`

### 4. DOM & Browser Events
- DOM introduction & selectors (`NodeList` vs. `HTMLCollection`)
- Creating, editing & removing DOM elements
- Beginner DOM projects
- Events, listeners & propagation — `29_Events/`

### 5. Asynchronous JavaScript & Networking
- Async JavaScript fundamentals & projects
- API requests & V8 engine basics
- Promises, chaining & error handling
- `fetch` API

### 6. Object-Oriented Programming & Internals
- Object-oriented fundamentals & object internals
- Prototypes & prototype chain
- `call`, `apply`/`this` binding & `bind`
- ES6 classes, constructors & `static` members
- Getters, setters & call stack overflow
- Lexical scoping & closures
- Array internals (`PACKED` vs. `HOLEY`, `JSVU`, V8 debug notes)

## How to Run

### Node.js (standalone `.js` files)
```bash
node 01_variables.js
```

### Browser (HTML & DOM event examples)
Open the `.html` files inside `29_Events/` directly in your browser or run them with a local dev server (such as VS Code Live Server).

## Repository Conventions

- Files and folders are numbered sequentially in study order.
- Commit history follows Conventional Commits (`feat:`, `fix:`) for clear tracking of new modules, documentation diagrams, and formatting fixes.

## Author

**Mayur Zope** — [@mayurZope06](https://github.com/mayurZope06)