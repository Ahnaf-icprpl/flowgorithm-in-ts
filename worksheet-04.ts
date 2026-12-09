console.log("=== ACTIVITY 1 ===");
function PrintWelcome(name: string): void {
  console.log("Welcome to Moklet Coding Club, " + name + "!");
}
PrintWelcome("Andi");

console.log("=== ACTIVITY 2 ===");
function Square(num: number): number {
  return num * num;
}
let numberToSquare: number = 6;
console.log("Square of " + numberToSquare + " is " + Square(numberToSquare));

console.log("=== ACTIVITY 3 ===");
function AddNumbers(a: number, b: number): number {
  return a + b;
}
let firstNum: number = 8;
let secondNum: number = 12;
console.log("Sum: " + AddNumbers(firstNum, secondNum));

console.log("=== ACTIVITY 4 ===");
function FinalPrice(price: number, discount: number): number {
  if (discount === 0) {
    discount = 5;
  }
  return price - (price * discount) / 100;
}
let coffeePrice: number = 20000;
console.log("Default discount price: Rp" + FinalPrice(coffeePrice, 0));
console.log("20% discount price: Rp" + FinalPrice(coffeePrice, 20));

console.log("=== ACTIVITY 5 ===");
function Factorial(n: number): number {
  let result: number = 1;
  for (let i = 1; i <= n; i++) {
    result = result * i;
  }
  return result;
}
let factInput: number = 5;
console.log(factInput + "! = " + Factorial(factInput));

console.log("=== ACTIVITY 6 ===");
function BMICategory(weight: number, height: number): string {
  let bmi: number = weight / (height * height);
  if (bmi < 18.5) {
    return "Underweight";
  } else if (bmi < 25) {
    return "Normal";
  } else if (bmi < 30) {
    return "Overweight";
  } else {
    return "Obese";
  }
}
let studentWeight: number = 60;
let studentHeight: number = 1.7;
let bmiValue: number = studentWeight / (studentHeight * studentHeight);
let category: string = BMICategory(studentWeight, studentHeight);
console.log("BMI: " + bmiValue.toFixed(1) + " - " + category);

console.log("=== ACTIVITY 7 ===");
function PrintReceiptLine(itemName: string, quantity: number, price: number): void {
  let subtotal: number = quantity * price;
  console.log(itemName + " x" + quantity + " @ Rp" + price + " = Rp" + subtotal);
}
PrintReceiptLine("Latte", 2, 18000);
PrintReceiptLine("Croissant", 1, 15000);

console.log("=== ACTIVITY 8 ===");
function CalculateSubtotal(price: number, quantity: number): number {
  return price * quantity;
}
function CalculateShipping(subtotal: number): number {
  if (subtotal >= 200000) {
    return 0;
  } else {
    return 15000;
  }
}
let itemPrice: number = 75000;
let itemQty: number = 2;
let orderSubtotal: number = CalculateSubtotal(itemPrice, itemQty);
let shippingCost: number = CalculateShipping(orderSubtotal);
let grandTotal: number = orderSubtotal + shippingCost;
console.log("Subtotal: Rp" + orderSubtotal);
console.log("Shipping: Rp" + shippingCost);
console.log("Grand Total: Rp" + grandTotal);

console.log("=== ACTIVITY 9 ===");
let TotalCalls: number = 0;
function LogCall(): void {
  TotalCalls = TotalCalls + 1;
  let callNumber: number = TotalCalls;
  console.log("Call #" + callNumber);
}
LogCall();
LogCall();
LogCall();
console.log("TotalCalls: " + TotalCalls);

console.log("=== ACTIVITY 10 ===");
function CalculateAverage(score1: number, score2: number, score3: number): number {
  return (score1 + score2 + score3) / 3;
}
function DetermineGrade(average: number): string {
  if (average >= 90) {
    return "A";
  } else if (average >= 80) {
    return "B";
  } else if (average >= 70) {
    return "C";
  } else if (average >= 60) {
    return "D";
  } else {
    return "F";
  }
}
function PrintReport(name: string, average: number, grade: string): void {
  console.log(name + " | Average: " + average.toFixed(1) + " | Grade: " + grade);
}
let studentNames: string[] = ["Andi", "Budi"];
let studentScores: number[][] = [
  [88, 92, 90],
  [75, 80, 78],
];
for (let i = 0; i < 2; i++) {
  let avg: number = CalculateAverage(
    studentScores[i][0],
    studentScores[i][1],
    studentScores[i][2]
  );
  let grade: string = DetermineGrade(avg);
  PrintReport(studentNames[i], avg, grade);
}
