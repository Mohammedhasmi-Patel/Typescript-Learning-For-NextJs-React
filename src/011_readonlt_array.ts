const ys: readonly number[] = [1, 2, 3];
const yss: ReadonlyArray<number> = [1, 2, 4];

const squareOfNumbers = yss.map((x) => x ** 2);
console.log(squareOfNumbers);
