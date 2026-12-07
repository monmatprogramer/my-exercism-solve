type Users = {
  name: string;
  sayHello: () => void;
};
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
function showId<T extends { id: number }>(item: T) {
  console.log(item.id);
}

function main() {
  showId({ id: 1, name: "Dara" });
  showId({ id: 2, price: 100 });
}

main();
