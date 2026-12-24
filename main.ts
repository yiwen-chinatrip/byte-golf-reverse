import fs from "fs";
const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const result = text.split("\n").map((line) => [...line].reverse().join("")).join("\n");
fs.writeFileSync("/output/" + file.replace(".in", ".out"), text && !text.endsWith("\n") ? result + "\n" : result);
