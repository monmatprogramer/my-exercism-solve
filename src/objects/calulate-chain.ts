class Calulator {
  add(num: number) {
    return this;
  }
  substract(num: number) {
    return this;
  }
  result() {
    return;
  }
}

const calulator = new Calulator();

const result = calulator.add(10).add(20).substract(5).result();

console.log(result);
