const systems = ["GPS", "compass", "battery", "motors"];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function check(name) {
  await sleep(100);
  console.log(`Checking ${name}... OK`);
}

let steps = 0;
for (const s of systems) {
  await check(s);
  steps += 1;
}
console.log(`All checks passed in ${steps} steps`);

let count = 3;
const id = setInterval(() => {
  if (count > 0) {
    console.log(count);
    count -= 1;
  } else {
    clearInterval(id);
    console.log("Takeoff!");
  }
}, 100);
