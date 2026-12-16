function preflight(battery, satellites) {
  if (battery < 30) {
    return { ok: false, reason: `battery ${battery}%` };
  }
  if (satellites < 8) {
    return { ok: false, reason: `only ${satellites} satellites` };
  }
  return { ok: true, reason: "all checks passed" };
}

function report(name, battery, satellites) {
  const { ok, reason } = preflight(battery, satellites);
  console.log(`${name}: ${ok ? "GO" : "NO GO"} (${reason})`);
}

report("Hawk", 88, 14);
report("Bolt", 25, 12);
report("Kite", 70, 5);
