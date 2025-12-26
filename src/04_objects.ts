/*
  
    => email is optional property if it is exist then its type is string otherwise nothing.


*/

type User = {
  id: number;
  name: string;
  email?: string;
  readonly createdAt: Date;
};

const user1: User = {
  id: 1,
  name: "Hasmi",
  createdAt: new Date(),
};

type Count = { [k: string]: number };
type CountRecord = Record<string, number>;

const c1: Count = { whatever: 500 };
const c2: CountRecord = { name: 55 };
