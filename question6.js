// Atlassian | Machine Coding: The Ultimate Deep Clone
// Question: Implement deepClone(obj). It must handle circular references.
// Atlassian specifically checks for memory efficiency and handling of nested structures without using JSON.stringify.

function deepClone(obj, map = new WeakMap()) {
  // 1. Base case: primitives and null don't need cloning.
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  // 2. Check if this object has already been cloned.
  // If yes, return the existing clone.
  // This prevents infinite recursion in circular references
  // and preserves references to shared nested objects.
  if (map.has(obj)) {
    return map.get(obj);
  }

  // 3. Create an empty array or object based on the input type.
  const clone = Array.isArray(obj) ? [] : {};

  // 4. Store the original object and its clone in WeakMap
  // BEFORE recursively cloning its properties.
  // This is essential for handling circular references.
  map.set(obj, clone);

  // 5. Iterate over own enumerable properties.
  // Recursively clone each property's value.
  for (const key of Object.keys(obj)) {
    clone[key] = deepClone(obj[key], map);
  }

  // 6. Return the fully cloned object.
  return clone;
}

// Test cases

const original = {
  a: 1,
  b: { c: 2 },
  d: [11, 7],
};

original.self = original; // Circular reference

const copy = deepClone(original);

console.log(copy !== original); // true
console.log(copy.b !== original.b); // true
console.log(copy.d !== original.d); // true
console.log(copy.self === copy); // true
console.log(copy.b.c); // 2
