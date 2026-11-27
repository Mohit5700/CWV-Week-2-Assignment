// Microsoft | Technical Round: The Microtask Priority Riddle
// Question: Predict the exact output. Explain why the asyncFn behaves differently than a standard promise chain.

console.log("1 - Sync");

// setTimeout callback is queued as a macrotask (task).
setTimeout(() => {
  console.log("2 - Macrotask");
}, 0);

async function asyncFn() {
  // Async functions execute synchronously until the first await.
  console.log("3 - Inside Async");

  // Suspends execution and schedules the continuation as a microtask.
  await Promise.resolve();

  console.log("4 - After Await");
}

asyncFn();

// .then() callback is also scheduled as a microtask.
Promise.resolve().then(() => {
  console.log("5 - Microtask");
});

console.log("6 - Sync End");

// Execution order:
// 1. Synchronous code
// 2. Microtasks (in FIFO order)
// 3. Macrotasks (when the event loop gets to them)
// Output: 1 3 6 4 5 2
