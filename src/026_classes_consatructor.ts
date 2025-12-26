class UserN199 {
  id: string;
  name: string;
  email?: string;
  createdAt: Date = new Date();

  constructor(id: string, name: string, email?: string) {
    // assign all required file d here
    this.id = id;
    this.name = name;
    if (email) {
      this.email = email;
    }
  }
}

const result199 = new UserN199("1", "Hasmi");
const result200 = new UserN199("2", "VinyB", "vinyb@gmail.com");
