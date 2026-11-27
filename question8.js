// Adobe | Conceptual Round
// Question: What will be logged? How do you fix this using the spread operator while keeping the code readable?

/*
    const state = {
    user: { id: 101, details: { city: 'Bangalore' } },
    theme: 'dark'
    };

    const newState = {...state };
    newState.user.details.city = 'Chennai';

    console.log(state.user.details.city); 
    Expected output? Why did it change?

*/

// How do we fix it using the spread operator?
// We need to create new copies at every level where we are making changes.

const state = {
  user: {
    id: 101,
    details: {
      city: "Bangalore",
    },
  },
  theme: "dark",
};

// Create a new object at every level of the modified path.
const newState = {
  ...state, // Shallow copy of the top-level object

  user: {
    ...state.user, // Create a new user object

    details: {
      ...state.user.details, // Create a new details object
      city: "Chennai", // Update city without mutating original state
    },
  },
};

console.log(state.user.details.city); // Bangalore
console.log(newState.user.details.city); // Chennai

// Verify that modified nested objects have new references.
console.log(state !== newState); // true
console.log(state.user !== newState.user); // true
console.log(state.user.details !== newState.user.details); // true

// Unmodified primitive property remains unchanged.
console.log(newState.theme); // dark

// Important interview concept: Do we need to copy everything?
// No!

// Suppose we only change the theme:
// const newState = {
//   ...state,
//   theme: 'light'
// };

// We don't need to deep-clone user because we aren't modifying it.
