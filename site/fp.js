export const eq = (a) => (b) => b === a;

export const not =
  (fn) =>
  (...args) =>
    !fn(...args);

export const neq = (a) => not(eq(a));

export const propEq = (key, value) => (obj) => obj?.[key] === value;

export const filter = (pred) => (xs) => xs.filter(pred);

export const partition = (pred) => (xs) =>
  xs.reduce(
    ([pass, fail], x) =>
      pred(x) ? [[...pass, x], fail] : [pass, [...fail, x]],
    [[], []],
  );

export const pipe =
  (...fns) =>
  (x) =>
    fns.reduce((acc, fn) => fn(acc), x);
