
// Qno1
let multiarray = [
    [],
    [],
    [],
]
// Qno2
let matrix = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1]
];
// Qno3
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
console.log("1 2 3 4 5 6 7 8 9 10");
// Qno4
// take input from user
let num = +prompt("Enter the number for table:");
let length = +prompt("Enter the length of table:");

// loop to print table
for (let i = 1; i <= length; i++) {
  console.log(num + " x " + i + " = " + (num * i));
}
// Qno5
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
// Qno6 
// part 1
document.write("Counting: ");

for (let i = 1; i <= 15; i++) {
  document.write(i);
  if (i < 15)
     {
    document.write(", ");
  }
}
// part2
for (let i = 10; i >= 1; i--) {
  console.log(i);
}
// part3
for (let i = 0; i <= 20; i += 2) {
  console.log(i);
}
// part4
for (let i = 1; i < 20; i += 2) {
  console.log(i);
}
// part5
for (let i = 2; i <= 20; i += 2) {
  console.log(i + "k");
}
