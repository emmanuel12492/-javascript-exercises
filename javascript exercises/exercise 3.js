// task 11
var marks =90;
if (marks >=90 && marks <=100){
    console.log ("A");  
}
else if (marks >=80 && marks <90){
    console.log ("B");
}
else if (marks >=70 && marks <80){
    console.log ("C");
}   
else if (marks >=60 && marks <70){
    console.log ("D");
}
else if ( marks <60){
    console.log ("F");
}


// Task 12
let length = 5;
let width = 10;

let area = length * width;
let perimeter = 2 * (length + width);

console.log(`Area: ${area}`);
console.log(`Perimeter: ${perimeter}`);

// Task 13
let year = 2024;

if ((year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0)) {
    console.log(`${year} is a leap year`);
} else {
    console.log(`${year} is not a leap year`);
}

// Task 14
let number = 47;

if (number % 3 === 0 && number % 5 === 0) {
    console.log(`${number} is divisible by both 3 and 5`);
} else if (number % 3 === 0) {
    console.log(`${number} is divisible by 3 only`);
} else if (number % 5 === 0) {
    console.log(`${number} is divisible by 5 only`);
} else {
    console.log(`${number} is not divisible by 3 or 5`);
}

// Task 15
let subject1 = 78;
let subject2 = 85;
let subject3 = 92;

let average = (subject1 + subject2 + subject3) / 3;

console.log(`Average marks: ${average.toFixed(2)}`);

if (average >= 90) {
    console.log("Excellent");
} else if (average >= 75) {
    console.log("Good");
} else if (average >= 60) {
    console.log("Average");
} else {
    console.log("Needs improvement");
}