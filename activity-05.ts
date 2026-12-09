let members: string[] = ["Andi", "Budi", "Citra", "Dewi", "Eka"];
let searchName: string = "Citra";
let foundIndex: number = -1;

for (let i = 0; i < members.length; i++) {
  if (members[i] === searchName) {
    foundIndex = i;
    break;
  }
}

if (foundIndex !== -1) {
  console.log("FOUND at index " + foundIndex);
} else {
  console.log("NOT FOUND");
}
