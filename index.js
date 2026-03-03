
// TASK 1 - VARIABLE + OUTPUT

function showDetails(){
    let name = "Venkatesan";
    let age = 25;
    let city = "Vellore";

    document.getElementById("output").innerHTML =
    "My name is " + name + ".<br>" +
    "I am " + age + " Years old.<br>" +
    "i am from " + city + "."
}
    let name = "Venkatesan";
    let age = 25;
    let city = "Vellore";

console.log("My name is " + name + ".");
console.log("I am " + age + " Years old.");
console.log( "i am from " + city + ".");

// TASK 2 - ALERT + CONFIRM + PROMPT

let  userName = prompt ("Enter your name:")

alert("Welcome " + userName + "!")

let choice = confirm ("Do you want to learn JavaScript");

if(choice){
    alert("Great Choice!")

}else {
    alert("No Peoblem");
}



//  TASK 3 - DATA TYPE CHECKER

let myString = "Hello";

let MyNumber = 100;

let myBoolean = true;

let myUndefined;

let myNull = null;

console.log("value:",myString, "| type:",typeof myString)
console.log("value:",MyNumber, "| type:",typeof MyNumber)
console.log("value:",myBoolean, "| type:",typeof myBoolean)
console.log("value:",myUndefined, "| type:",typeof myUndefined)
console.log("value:",myNull, "| type:",typeof myNull)


//  TASK 4 - ARRAY PRACTICE

let colors = ["Red", "Blue", "Green", "White", "Purple" ,"Black"]

console.log("First Color:" , colors[0]);

console.log("Last Color:" , colors[colors.length - 1]);

console.log("Total Color:" , colors.length);

for (let i = 0; i< colors.length; i++){
    console.log("Index " + i + ":",colors[i]);
}

// TASK 5 - ARRAY DYNAMIC ACCESS

let subjects = ["Maths", "Science", "English", "Tamil", "Computer"];

let index = prompt("Enter index number (0 to 4):");

index = Number(index);

if(index >= 0 && index < subjects.length) {
    console.log("Selected Subject:", subjects[index]);

}else {
    console.log("Invalid index! Please enter a number between 0 and 4.")
}

// TASK 6 -OBJECT PRACTICE

let student = {
    name: "Venkatesan" ,
    age: 25,
    course: "JavaScript",
    skills:["HTML", "CSS", "React-js"]
}

console.log("Student Name:", student.name);
console.log("Student Skill:", student.skills);
console.log("Course Name:", student.course);


// TASK 7 - MIXED CONCEPT TASK

let stockQuantity = prompt("Enter stock quantity:")
let product = {
    name: "Laptop",
    price: 45000,
    category:"Electronics",
    inStock:stockQuantity < 5
};

console.log("Product Name:", product.name);
console.log ("Price:", product.price);

if(product.inStock) {
    console.log("Available: Yes");
}else {
    console.log("out of Stock")
}

// TASK 8 - FRUIT OBJECT ADVANCED

let fruits = {
    tropical: ["mango", "pineapple"],
    berries: ["strawberry","blueberry"],
    citrus:["orange", "lemon"]
};

console.log("Blueberry:", fruits.berries[1]);
console.log("Lemon:", fruits.citrus[1]);
console.log("Mango:", fruits.tropical[0]);
console.log("Total Categories:", Object.keys(fruits).length)
