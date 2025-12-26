class BankAccount {
  private owner: string;
  private balance: number = 0;

  #otp: number = 123456;

  constructor(owner: string) {
    this.owner = owner;
  }

  deposit(amt: number) {
    if (amt <= 0) {
      throw new Error("Amount must be greater than 0");
    }
    this.balance += amt;
  }

  getBalance() {
    return this.balance;
  }

  verifyOtp(code: number) {
    return this.#otp === code;
  }
}
