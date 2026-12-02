// TODO: Create a function
//  that validates user input

function validateUserInput() {

    // Get user input
    let name = prompt("Enter your name:");
    let email = prompt("Enter your email:");
    let password = prompt("Enter your password:");
    let age = prompt("Enter your age:");

    // Check for empty fields
    if (!name || !email || !password || !age) {
        console.log("Error: All fields are required!");
        return false;
    }

    // Validate name
    if (name.trim().length < 3) {
        console.log("Error: Name must have at least 3 characters.");
        return false;
    }

    // Validate email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        console.log("Error: Invalid email address.");
        return false;
    }

    // Validate password
    if (password.length < 8) {
        console.log("Error: Password must have at least 8 characters.");
        return false;
    }

    // Validate age
    if (isNaN(age) || Number(age) < 18 || Number(age) > 100) {
        console.log("Error: Age must be between 18 and 100.");
        return false;
    }

    console.log("Success! User input is valid.");

    return true;
}

validateUserInput();

// TODO: Create a function 
// that demonstrates multiple
//  error types

function showErrors() {

    try {
        // TypeError
        let name = null;
        console.log(name.toUpperCase());

    } catch (error) {
        console.log("Type Error: Cannot use a method on a null value.");
    }

    try {
        // ReferenceError
        console.log(myVariable);

    } catch (error) {
        console.log("Reference Error: This variable does not exist.");
    }

    try {
        // SyntaxError
        JSON.parse("{name: John}");

    } catch (error) {
        console.log("Syntax Error: The JSON format is incorrect.");
    }

    try {
        // RangeError
        let number = 1000000;
        number.toPrecision(500);

    } catch (error) {
        console.log("Range Error: The number is outside the allowed range.");
    }

    console.log("Program completed!");
}

showErrors();

// TODO: Create a collection
//  of helper functions for
//  string manipulation

// uppercase
function upper(str) {
    return str.toUpperCase();
}

// lowercase
function lower(str) {
    return str.toLowerCase();
}

// Get text length
function count(str) {
    return str.length;
}

// Get first letter
function first(str) {
    return str[0];
}

// Reverse text
function reverse(str) {
    return str.split("").reverse().join("");
}


// Examples
let name = "DRE'ION";

console.log(upper(name));
console.log(lower(name));
console.log(count(name));
console.log(first(name));
console.log(reverse(name));

// TODO: Create helper functions
//  for array operations

// Add item
function add(arr, item) {
    arr.push(item);
}

// Remove last item
function remove(arr) {
    arr.pop();
}

// Get first item
function first(arr) {
    return arr[0];
}

// Get last item
function last(arr) {
    return arr[arr.length - 1];
}

// Count items
function count(arr) {
    return arr.length;
}


// Examples
let fruits = ["Apple", "Banana", "Orange"];

add(fruits, "Mango");
console.log(fruits);

remove(fruits);
console.log(fruits);

console.log(first(fruits));

console.log(last(fruits));

console.log(count(fruits));
