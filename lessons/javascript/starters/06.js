class Drone {
  constructor(name) {
    // Set name, battery (100) and altitude (0)
  }

  // climb(m), descend(m), get state(), report()
}

class CameraDrone extends Drone {
  // constructor that also sets photos to 0, and snap()
}

const hawk = new CameraDrone("Hawk");
console.log(hawk.report());
hawk.climb(50);
hawk.snap();
console.log(hawk.report());
hawk.descend(30);
hawk.snap();
hawk.snap();
console.log(hawk.report());
hawk.descend(40);
console.log(hawk.report());
console.log(`Photos taken: ${hawk.photos}`);
