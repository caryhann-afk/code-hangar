function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class DroneState {
  constructor(name) {
    this.name = name;
    this.mode = "?";
    this.armed = false;
    this.alt = 0;
    this.speed = 0;
    this.battery = 100;
    this.alerts = 0;
  }

  get bar() {
    const filled = Math.round(this.battery / 10);
    return "#".repeat(filled) + ".".repeat(10 - filled);
  }
}

const fleet = new Map();

function alert(state, text) {
  // Print the alert and count it
}

function handle(msg) {
  // Find or add the drone's state, then switch on msg.type
}

function readMessages() {
  // Read every line, keep the good ones, count the bad ones
}

async function replay(messages) {
  // Handle each message with await sleep(10) between them
}

function drawDashboard() {
  // Print the blank line, the header and one row for each drone
}

// Put the steps together and print the summary
