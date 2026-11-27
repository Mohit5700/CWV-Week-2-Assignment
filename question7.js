// Zeta | Technical Round: Deep Equality Utility
// Question: Implement isDeepEqual(obj1, obj2).
// This is essential in frontend development for optimizing re-renders in components where you only want to update if the data actually changed.

function isDeepEqual(obj1, obj2) {
  // 1. If both values are strictly equal, they are already equal.
  // Handles equal primitives and identical object references.
  if (obj1 === obj2) {
    return true;
  }

  // 2. Handle null and primitive values.
  // If either value is null or not an object, they cannot be
  // deeply equal (we already checked strict equality above).
  if (
    obj1 === null ||
    obj2 === null ||
    typeof obj1 !== "object" ||
    typeof obj2 !== "object"
  ) {
    return false;
  }

  // 3. Get all own enumerable string-keyed properties.
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  // 4. Different number of keys means different objects.
  if (keys1.length !== keys2.length) {
    return false;
  }

  // 5. Compare each key and its corresponding value.
  for (const key of keys1) {
    // Ensure the second object contains the same key.
    if (!Object.hasOwn(obj2, key)) {
      return false;
    }

    // Recursively compare values.
    // Handles nested objects and arrays.
    if (!isDeepEqual(obj1[key], obj2[key])) {
      return false;
    }
  }

  // 6. All keys and nested values match.
  return true;
}

// Test cases

const profileA = {
  name: "Vasanth",
  roles: ["admin", "mentor"],
  meta: { id: 1 },
};

const profileB = {
  name: "Vasanth",
  roles: ["admin", "mentor"],
  meta: { id: 1 },
};

const profileC = {
  name: "Vasanth",
  roles: ["admin"],
  meta: { id: 1 },
};

console.log("Test 1 (Identical):", isDeepEqual(profileA, profileB)); // true

console.log("Test 2 (Different Roles):", isDeepEqual(profileA, profileC)); // false

console.log(
  "Test 3 (Nested Change):",
  isDeepEqual(profileA, {
    ...profileB,
    meta: { id: 2 },
  }),
); // false

console.log("Test 4 (Primitive):", isDeepEqual(10, 10)); // true

// Why is this useful in React?

/*
const prevProps = {
  user: { name: "Vasanth", age: 26 }
};

const nextProps = {
  user: { name: "Vasanth", age: 26 }
}; 
*/

/*
A shallow comparison sees different object references. A deep comparison checks their actual contents.
This concept is related to:
- React.memo()
- useMemo()
- useCallback()
- Custom comparison functions in React.
*/
