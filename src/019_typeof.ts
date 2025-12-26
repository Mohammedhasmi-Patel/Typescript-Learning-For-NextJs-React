function describeTypeOf(x: unknown): string {
  const dataType = typeof x;

  switch (dataType) {
    case "bigint":
      return "BigInt";
    case "boolean":
      return "boolean";
    case "function":
      return "function";
    case "number":
      return "number";
    case "object":
      return "object";
    case "string":
      return "string";
    case "symbol":
      return "symbol";
    case "undefined":
      return "undefined";
  }
}

console.log(describeTypeOf("hi"));
console.log(describeTypeOf(23));
console.log(describeTypeOf(true));
console.log(describeTypeOf(10n));
console.log(describeTypeOf(Symbol("hasmi")));
console.log(describeTypeOf(undefined));
console.log(describeTypeOf(() => {}));
console.log(describeTypeOf(null));
console.log(describeTypeOf({}));

