class Temperature {
  #celcius = 0;

  constructor(celcius: number) {
    this.#celcius = celcius;
  }

  get celcius(): number {
    return this.#celcius;
  }

  set celcius(value: number) {
    if (Number.isNaN(value)) {
      throw new Error("not a number! please check input");
    }
    this.#celcius = value;
  }

  get farenhit() {
    return (this.#celcius * 9) / 5 + 32;
  }

  set farenhit(f: number) {
    this.#celcius = ((f - 32) * 5) / 9;
  }
}
