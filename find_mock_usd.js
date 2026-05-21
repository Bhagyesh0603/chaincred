const fs = require("fs");
const path = require("path");

const content = fs.readFileSync("d:/Mumbai Hacks 3.0/chaincred/node_modules/@tychilabs/ugf-testnet-js/dist/index.js", "utf8");
// Let's find any occurrences of token address patterns, or search for "usd" or "mock" case-insensitive
const lines = content.split("\n");
lines.forEach((line, idx) => {
  if (line.toLowerCase().includes("usd") || line.toLowerCase().includes("token") || line.toLowerCase().includes("mock")) {
    console.log(`Line ${idx + 1}: ${line.trim()}`);
  }
});
