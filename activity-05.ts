import * as readline from "node:readline/promises";

const members: string[] = ["Andi", "Budi", "Citra", "Dewi", "Eka"];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const searchName: string = (await rl.question("Enter student name: ")).trim();
rl.close();

let foundIndex: number = -1;

for (let i = 0; i < members.length; i++) {
  if (members[i].toLowerCase() === searchName.toLowerCase()) {
    foundIndex = i;
    break;
  }
}

if (foundIndex !== -1) {
  console.log(`FOUND at index ${foundIndex}`);
} else {
  console.log("NOT FOUND");
}
