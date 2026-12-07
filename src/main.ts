//---------
// type generic
//--------
// T must be compatible with string type
// 'extends' is constraint
function getValue<T extends string>(value: T): T {
  return value;
}
function getName<T extends { name: string }>(user: T) {
  return user.name;
}
function main() {
  const user = {
    id: 1,
    name: "Dara",
    age: 25,
  };
  console.log(getName(user));
}

main();
