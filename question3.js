// Meta (Facebook) | Technical Trivia: Context in Arrow Functions
// Question: What will be the output? Can the context of greet be changed using .call()? Why or why not?

const profile = {
  userName: "Vasanth",

  // Arrow functions inherit `this` from their lexical scope.
  // call(), apply(), and bind() cannot override it.
  greet: () => {
    console.log(`Hi, I'm ${this.userName}`);
  },

  // Regular functions have dynamic `this`.
  welcome: function () {
    console.log(`Welcome, ${this.userName}`);
  },
};

const friend = { userName: "Candidate" };

// Arrow function ignores the explicitly provided context.
profile.greet.call(friend);

// Regular function uses the context provided by call().
profile.welcome.call(friend);

// Output:
// Hi, I'm undefined
// Welcome, Candidate
