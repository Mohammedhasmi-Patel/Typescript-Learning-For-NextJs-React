const ROLES = ["admin", "user", "operator"] as const;

// derive a union from the array
type Role = (typeof ROLES)[number];

function setRole(r1: Role) {
  console.log(r1);
}

setRole("operator");
