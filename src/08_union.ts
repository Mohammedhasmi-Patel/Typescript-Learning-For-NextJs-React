// value -> this or that

function printId(id: string | number) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(`the value of id is ${id}`);
  }
}

// printId("hasmi genius");

// object union

type Admin = { role: "Admin"; permission: string[] };
type Customer = { role: "Customer"; loyaltyPoints: number };

function describeUser(u: Admin | Customer) {
  if (u.role === "Admin") {
    console.log(u.permission);
  } else {
    console.log(u.loyaltyPoints);
  }
}
