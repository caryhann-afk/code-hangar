let minute = 0;
let lowest = 100;

let line = prompt();
while (line !== null) {
  const pct = Number(line);
  minute++;
  let label = "OK";
  if (pct < 20) {
    label = "RTL";
  } else if (pct < 50) {
    label = "LOW";
  }
  console.log(`Minute ${minute}: ${pct}% ${label}`);
  if (pct < lowest) {
    lowest = pct;
  }
  line = prompt();
}

console.log(`Lowest: ${lowest}%`);
