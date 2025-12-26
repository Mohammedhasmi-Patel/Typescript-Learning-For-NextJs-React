console.log("This Is Hasmi");

type InExample1 = { role: "Admin"; permission: string[] };
type InExample2 = { role: "User"; expiresAt: Date };

type UserExample = InExample1 | InExample2;

function describeUserExample(u: UserExample) {
  if ("permission" in u) {
    console.log(u.role);
  } else {
    console.log(u.expiresAt);
  }
}
