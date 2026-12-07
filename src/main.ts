//---------
// type generic
//--------
function getValue<T extends string>(value: T): T {
  return value;
}
function main() {
  console.log(getValue("hello"));
}

main();
