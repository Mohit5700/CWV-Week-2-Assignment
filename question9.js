// Polyfill of call, apply and bind

const car = {
  name: "Ferrari",
  color: "Red",
};

function purchaseCar(currency, price) {
  console.log(
    `I have purchases a ${this.color} ${this.name} for ${currency}${price}`,
  );
}

Function.prototype.myCall = function (context = {}, ...args) {
  if (typeof this !== "function") {
    throw new Error(this + "It's not callable");
  }

  context = context || globalThis;
  const fnSymbol = Symbol();
  context[fnSymbol] = this;
  const result = context[fnSymbol](...args);
  delete context[fnSymbol];
  return result;
};

Function.prototype.myApply = function (context = {}, args = []) {
  if (typeof this !== "function") {
    throw new Error(this + "It's not callable");
  }

  if (!Array.isArray(args)) {
    throw new TypeError("CreateListFromArrayLike called on non-object");
  }

  context = context || globalThis;
  const fnSymbol = Symbol();
  context[fnSymbol] = this;
  const result = context[fnSymbol](...args);
  delete context[fnSymbol];
  return result;
};

Function.prototype.myBind = function (context = {}, ...args) {
  if (typeof this !== "function") {
    throw new Error(this + " cannot be bound as it is not callable");
  }

  context = context || globalThis;
  const fnSymbol = Symbol();
  context[fnSymbol] = this;

  return function (...newArgs) {
    const result = context[fnSymbol](...args, ...newArgs);
    delete context[fnSymbol];
    return result;
  };
};

purchaseCar.myCall(car, "$", 1000);

purchaseCar.myApply(car, ["$", 2000]);

purchaseCar.myBind(car)("$", 3000);
purchaseCar.myBind(car, "$")(4000);
purchaseCar.myBind(car, "$", 5000)();
