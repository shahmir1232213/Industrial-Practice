function* test() {
  console.log("A");

  yield;

  console.log("B");

  yield;

  console.log("C");
}
const generator = test();
generator.next()
generator.next()
generator.next()