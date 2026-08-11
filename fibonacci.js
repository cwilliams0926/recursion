const fibs = (number) => {
  if (number === 0) return 0;
  let fib0 = 0;
  let fib1 = 1;
  let current = 1;
  for (let i = 1; i < number; i++) {
    current = fib1 + fib0;
    fib0 = fib1;
    fib1 = current;
  }

  return current;
};

const fibsRec = (number) => {
  if (number < 2) return number;
  return fibsRec(number - 1) + fibsRec(number - 2);
};

export { fibs, fibsRec };
