class Calulator {
  totalNum: number = 0;
  add(numAdd: number) {
    this.totalNum = this.totalNum + numAdd;
    return this;
  }
  substract(num: number) {
    console.log("👉 ", this.totalNum);
    console.log("numSub: ", num);
    return this;
  }
  result() {
    return this.totalNum;
  }
}

const calulator = new Calulator();

const resultnew = calulator.add(10).add(20).substract(5).result();

console.log(resultnew);
