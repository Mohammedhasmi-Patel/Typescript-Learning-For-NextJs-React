// Return Type

// Parameter<F>

function ExtractUserInfo(id: string, isExtraInfo = false) {
  return {
    id,
    name: "Hasmi Genius",
    log: isExtraInfo ? "Details" : (undefined as string | undefined),
  };
}

type GetUserReturnInfo = ReturnType<typeof ExtractUserInfo>;
type GetUserParamsInfo = Parameters<typeof ExtractUserInfo>;

const argsInfo: GetUserParamsInfo = ["1", false];

class PersonHasmi {
  constructor(public name: string, public age: number) {}

  greet() {
    return `Hi i am this -> ${this.name}`;
  }
}

type PersonInstanceN1 = InstanceType<typeof PersonHasmi>;
type PersonCtoArgsN1 = ConstructorParameters<typeof PersonHasmi>;

