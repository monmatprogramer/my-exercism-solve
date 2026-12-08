class QueryBuild {
  where(field: string, value: any) {
    console.log(field, value);
    // Make chain
    // Multiple request
    // return current object
    return this;
  }
}

class Person {
  sayHello() {
    console.log(this);
  }
}

const query = new QueryBuilder();
const result = query.where("name", "Mon Mat");

// const person = new Person();
// person.sayHello();
