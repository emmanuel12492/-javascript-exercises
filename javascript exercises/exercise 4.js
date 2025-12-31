// Task 16
let character = "A";

if (character >= "A" && character <= "Z") {
    console.log(`"${character}" is an uppercase letter`);
} else if (character >= "a" && character <= "z") {
    console.log(`"${character}" is a lowercase letter`);
} else {
    console.log(`"${character}" is neither an uppercase nor lowercase letter`);
}


// Task 17
let age = 25;
let hasLicense = true;

if (age >= 18 && hasLicense) {
    console.log("This person can drive");
} else {
    console.log("This person cannot drive");
}


// Task 18
let totalAmount = 1000;
let isMember = true;
let discountRate;
let finalAmount;

if (isMember) {
    discountRate = 0.20; // 20% discount
} else {
    discountRate = 0.05; // 5% discount
}

let discount = totalAmount * discountRate;
finalAmount = totalAmount - discount;

console.log(`Original amount: $${totalAmount}`);
console.log(`Discount applied: ${discountRate * 100}% ($${discount})`);
console.log(`Final amount: $${finalAmount}`);


// Task 19
let number = 15;

console.log(`Numbers from 1 to ${number} that are divisible by 3:`);
for (let i = 1; i <= number; i++) {
    if (i % 3 === 0) {
        console.log(i);
    }
}


// Task 20
let hour = 14;

if (hour >= 5 && hour < 12) {
    console.log("Good morning");
} else if (hour >= 12 && hour < 18) {
    console.log("Good afternoon");
} else if (hour >= 18 && hour < 22) {
    console.log("Good evening");
} else {
    console.log("Good night");
}