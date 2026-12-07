//---------
// type generic
//--------
function getValue<T>(value: T): T {
  return value;
}
function main() {
  console.log(getValue("100 hello"));
}

main();
