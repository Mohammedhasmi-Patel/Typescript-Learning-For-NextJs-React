// Interface in typescript

interface User984 {
  id: string;
  name: string;
  email?: string;
  readonly createdAt: Date;
}

const user: User984 = {
  id: "123",
  name: "Hasmi Genius",
  createdAt: new Date(),
};
  