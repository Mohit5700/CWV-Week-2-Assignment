// Flipkart | Machine Coding Round: Robust Debounce Utility
// Question: Implement a debounce utility.
// Explanation - https://chatgpt.com/s/t_6b0944cd3ecc8191af8c7253d3929829

function debounce(func, wait, immediate = false) {
  // Stores the timer ID. Shared across all calls because of closure.
  let timeout;

  // Return a new function instead of executing func immediately.
  return function (...args) {
    // Preserve the context and arguments of the original function.
    const context = this;

    // In immediate mode, execute only if there is no active timer.
    // This makes the first call execute immediately.
    const callNow = immediate && !timeout;

    // Cancel the previous timer whenever a new call comes in.
    // This resets the waiting period after every call.
    clearTimeout(timeout);

    // Start a new timer.
    timeout = setTimeout(() => {
      // Timer has expired, so the cooldown period is over.
      // Setting it to null allows the next call to execute immediately.
      timeout = null;

      // In normal (trailing) debounce mode, execute func only
      // after the user stops triggering the function for 'wait' ms.
      if (!immediate) {
        func.apply(context, args);
      }

      // In immediate (leading) mode, we don't execute func here.
      // It has already executed on the first call using callNow.
      // This timer only manages the cooldown period.
    }, wait);

    // Execute immediately on the first call in leading mode.
    // Subsequent calls during the cooldown period are ignored.
    if (callNow) {
      func.apply(context, args);
    }
  };
}

// Example usage:

function search(value) {
  console.log("Searching for:", value);
}

// Trailing debounce: executes after the user stops typing for 300ms.
const debouncedSearch = debounce(search, 300);

// Leading debounce: executes immediately on the first call,
// then ignores further calls until 300ms after the last call.
const debouncedClick = debounce(search, 300, true);
