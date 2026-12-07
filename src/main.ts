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
function greetUser<T extends { sayHello: () => void }>(user: T) {
  user.sayHello();
}
function add(a: number, b: number) {
  return a + b;
}

function main() {
  const user: Users = {
    name: "Dara",
    sayHello() {
      console.log("Hello!");
    },
  };
  greetUser(user);
}

main();
