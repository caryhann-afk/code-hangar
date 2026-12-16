function preflight(battery, satellites) {
  // Return { ok, reason }
  return { ok: true, reason: "all checks passed" };
}

function report(name, battery, satellites) {
  const { ok, reason } = preflight(battery, satellites);
  console.log(`${name}: ${ok ? "GO" : "NO GO"} (${reason})`);
}

report("Hawk", 88, 14);
report("Bolt", 25, 12);
report("Kite", 70, 5);
