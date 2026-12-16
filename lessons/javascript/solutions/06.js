class Drone {
  constructor(name) {
    this.name = name;
    this.battery = 100;
    this.altitude = 0;
  }

  climb(m) {
    this.altitude += m;
    this.battery -= m / 10;
  }

  descend(m) {
    const drop = Math.min(m, this.altitude);
    this.altitude -= drop;
    this.battery -= drop / 10;
  }

  get state() {
    return this.altitude > 0 ? "FLYING" : "LANDED";
  }

  report() {
    return `${this.name}: ${this.altitude} m, ${this.battery}%, ${this.state}`;
  }
}

class CameraDrone extends Drone {
  constructor(name) {
    super(name);
    this.photos = 0;
  }

  snap() {
    this.photos += 1;
  }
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
