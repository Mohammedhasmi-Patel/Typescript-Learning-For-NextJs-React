function func1(a: number, b: number): number {
  return a + b;
}

// const squareOfNumber = (n: number) => n * 2;

function greetPerson(name?: string): string {
  const greetingMsg = name ? `Hello ${name}` : "Hello Guest User";
  return greetingMsg;
}

console.log(greetPerson("Mohammedhasmi"));
console.log(greetPerson());
