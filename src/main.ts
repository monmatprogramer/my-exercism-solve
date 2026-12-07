//---------
// type generic
//--------
function getValue<T>(value: T): T {
  return value;
}
function main() {
  console.log(getValue(true));
}

main();
