class Calulator {
  totalNum: number = 0;
  add(numAdd: number) {
    const temp = numAdd;
    console.log("numAdd: ", numAdd);
    return this;
  }
  substract(num: number) {
    console.log("numSub: ", num);
    return this;
  }
  result() {
    add;
    return;
  }
}

const calulator = new Calulator();

const result = calulator.add(10).add(20).substract(5).result();

console.log(result);
