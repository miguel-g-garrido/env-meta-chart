const url = process.argv[2] ?? "http://localhost:3000";
const html = await (await fetch(url)).text();
const counts = new Map<string, number>();
let prev = "";
for (const m of html.matchAll(/<meta\s+name="([^"]+)"/g)) {
  if (m[1] === prev) continue;
  prev = m[1];
  counts.set(prev, (counts.get(prev) ?? 0) + 1);
}
for (const [k, v] of counts) console.log(`${k.padEnd(16)} ${"#".repeat(v)}`);