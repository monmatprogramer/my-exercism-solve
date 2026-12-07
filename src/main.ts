//---------
// type generic
//--------
// T must be compatible with string type
// 'extends' is constraint
function getValue<T extends string>(value: T): T {
  return value;
}
function main() {
  console.log(getValue("hello"));
}

main();
