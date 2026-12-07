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
  console.log(getValue("hello"));
}

main();
