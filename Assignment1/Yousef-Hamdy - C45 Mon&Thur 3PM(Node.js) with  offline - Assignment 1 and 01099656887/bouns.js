var createCounter = function (init) {
  let counter = init;
  const obj = {
    increment: function () {
      counter += 1;
      return counter;
    },
    decrement: function () {
      counter -= 1;
      return counter;
    },
    reset: function () {
      counter = init;
      return counter;
    },
  };

  return obj;
};

const counter1 = createCounter(0);
console.log(counter1.increment()); // 1
console.log(counter1.increment()); // 2
console.log(counter1.decrement()); //1
console.log(counter1.reset()); //0
console.log("===================================");
const counter2 = createCounter(5);
console.log(counter2.increment()); // 6
console.log(counter2.reset()); //5
console.log(counter2.decrement()); //4
