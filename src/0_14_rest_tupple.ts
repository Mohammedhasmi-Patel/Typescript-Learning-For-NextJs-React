function sumAllNumbers(...xs: number[]): number {
  const sum = xs.reduce((val, x) => {
    return val + x;
  }, 0);
  return sum;
}

console.log(sumAllNumbers(1, 2, 4, 5));
