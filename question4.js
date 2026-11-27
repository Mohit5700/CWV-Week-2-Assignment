// Swiggy | Machine Coding: Recursive Array Flattening
// Question: Implement a polyfill for Array.prototype.flat(). Your implementation must handle the depth argument correctly.

function customFlat(arr, depth = 1) {
  const result = [];

  for (const element of arr) {
    if (Array.isArray(element) && depth > 0) {
      result.push(...customFlat(element, depth - 1));
    } else {
      result.push(element);
    }
  }

  return result;
}

const arr = [1, [2, 3, 4], [5, [6, 7]]];

console.log(customFlat(arr)); // [1, 2, 3, 4, 5, [6, 7]]
console.log(customFlat(arr, 2)); // [1, 2, 3, 4, 5, 6, 7]
console.log(customFlat(arr, Infinity)); // [1, 2, 3, 4, 5, 6, 7]
