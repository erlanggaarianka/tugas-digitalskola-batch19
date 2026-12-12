const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Jumlah barisnya mau berapa boskuh: ", (input) => {
  const rows = parseInt(input);

  for (let i = 1; i <= rows; i++) {
    console.log("*".repeat(i));
  }

  readline.close();
});