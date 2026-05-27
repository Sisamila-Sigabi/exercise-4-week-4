let numbers = [1, 2, 3, 4, 5];
let int = 5;
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}
console.log("Countdown:");
while (int >= 1) {
  console.log(int);
  int--;
}
console.log("Even numbers:");
// for (let even = 0; even < numbers.length; even++) {
//   let div = numbers[even] % 2;
//   if (div === int) {
//     console.log("space " + numbers[even]);
//   }
// }
for (let even = 0; even < numbers.length; even++) {
  if (numbers[even] % 2 === 0) {
    console.log(numbers[even]);
  }
}
console.log("Sum of Array:");
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
console.log("Sum of numbers = " + sum);
