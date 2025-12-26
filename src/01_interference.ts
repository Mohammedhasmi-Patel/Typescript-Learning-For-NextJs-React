// Goal -> Understand when to let Typescript infer types

// ts -> js very well
// when ts will writes the types

let count = 0;
let site = "acedevhu";
const scors = [10, 20, 30];

/*
    => in above example the typescript knows the tye aleready so its okay to define it

*/

export function add(a: number, b: number): number {
  return a + b;
}
