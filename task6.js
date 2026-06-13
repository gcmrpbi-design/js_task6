//Task1:Employee Bonus Calculator
 
let employee = {
    name: "Rahul",
    salary: 50000,
    experience: 4
};
 
let bonus = 0;
 
if (employee.experience >= 5) {
    bonus = employee.salary * 0.20;
} else if (employee.experience >= 2) {
    bonus = employee.salary * 0.10;
} else {
    bonus = employee.salary * 0.05;
}
 
let finalSalary = employee.salary + bonus;
 
// Output
console.log("Employee Name :", employee.name);//Rahul
console.log("Salary :", employee.salary);//50000
console.log("Experience :", employee.experience, "Years");//4 years
console.log("Bonus :", bonus);//5000
console.log("Final Salary :", finalSalary);//55000
 
//--------------------------------------------------------------------------------//
//Task 2 : College Admission System
 
let studentName = "Rahul";
let age = 18;
let percentage = 75;
 
if (age >= 17) {
 
    if (percentage >= 60) {
        console.log("Student Name :", studentName);
        console.log("Age :", age);
        console.log("Percentage :", percentage + "%");
        console.log("Admission Approved");
    } else {
        console.log("Student Name :", studentName);
        console.log("Age :", age);
        console.log("Percentage :", percentage + "%");
        console.log("Admission Rejected");
    }
 
} else {
    console.log("Student Name :", studentName);
    console.log("Age :", age);
    console.log("Percentage :", percentage + "%");
    console.log("Admission Rejected");
}
//output: Student Name : Rahul
//        Age : 18
//        Percentage : 75%
//        Admission Approved
 
// Student Name : Kiran
// Age : 16
// Percentage : 85%
// Admission Rejected
//--------------------------------------------------------------------------//
 
// Task 3: Food Delivery Menu
 
let choice = 1;
 
switch (choice) {
    case 1:
        console.log("Order Confirmed : Pizza");
        break;
 
    case 2:
        console.log("Order Confirmed : Burger");
        break;
 
    case 3:
        console.log("Order Confirmed : Shawarma");
        break;
 
    case 4:
        console.log("Order Confirmed : Fried Rice");
        break;
 
    default:
        console.log("Invalid Selection");
}
//output: Order Confirmed : Pizza
//-----------------------------------------------------------------------------//
//Task 4: Attendance Tracker
 
let students = [
    "Rahul",
    "Kiran",
    "Naveen",
    "Priya",
    "Anjali",
    "Ravi",
    "Sneha",
    "Vijay",
    "Pooja",
    "Arjun"
];
 
console.log("Student List:");
for (let student of students) {
    console.log(student);
}
 
let totalStudents = students.length;
 
console.log("Total Students:", totalStudents);
//output:Student List:
// Rahul
// Kiran
// Naveen
// Priya
// Anjali
// Ravi
// Sneha
// Vijay
// Pooja
// Arjun
 
// Total Students: 10
//--------------------------------------------------------------------------//
 
//Task 5: E-Commerce Cart
 
let cart = [
    { product: "Mobile", price: 15000 },
    { product: "Headset", price: 2000 },
    { product: "Charger", price: 1000 }
];
 
console.log("Products in Cart:");
for (let item of cart) {
    console.log(item.product);
}
 
let totalValue = 0;
 
for (let item of cart) {
    totalValue += item.price;
}
 
console.log("Total Cart Value:", totalValue);
 
let expensiveProduct = cart[0];
 
for (let item of cart) {
    if (item.price > expensiveProduct.price) {
        expensiveProduct = item;
    }
}
 
console.log("Most Expensive Product:", expensiveProduct.product);
console.log("Price:", expensiveProduct.price);
//output: Products in Cart:
// Mobile
// Headset
// Charger
 
// Total Cart Value: 18000
 
// Most Expensive Product: Mobile
// Price: 15000
//---------------------------------------------------------------------------------//
 
//Task 6: Bank Account Management
 
let balance = 10000;
 
function deposit(amount) {
    balance += amount;
    console.log("Deposited Amount:", amount);
}
 
function withdraw(amount) {
    if (amount <= balance) {
        balance -= amount;
        console.log("Withdrawn Amount:", amount);
    } else {
        console.log("Insufficient Balance");
    }
}
 
function checkBalance() {
    console.log("Current Balance:", balance);
}
 
checkBalance();
 
deposit(5000);
checkBalance();
 
withdraw(3000);
checkBalance();
//output: Current Balance: 10000
 
// Deposited Amount: 5000
// Current Balance: 15000
 
// Withdrawn Amount: 3000
// Current Balance: 12000
//---------------------------------------------------------------------------------//
 
// Task 7: Movie Ticket Booking
 
function bookTicket(age) {
    if (age < 5) {
        console.log("Free Ticket");
    }
    else if (age >= 5 && age < 18) {
        console.log("Ticket Price: ₹100");
    }
    else if (age >= 18 && age <= 60) {
        console.log("Ticket Price: ₹200");
    }
    else {
        console.log("Ticket Price: ₹120");
    }
}
 
bookTicket(25);
//output: bookTicket(3);   // Free Ticket
bookTicket(10);  // Ticket Price: ₹100
bookTicket(25);  // Ticket Price: ₹200
bookTicket(65);  // Ticket Price: ₹120
 
//----------------------------------------------------------------------------------//
 
// Task 8: Online Shopping Discount
 
let purchaseAmount = 6000;
let discount = 0;
 
if (purchaseAmount > 5000) {
    discount = purchaseAmount * 0.20;
}
else if (purchaseAmount > 3000) {
    discount = purchaseAmount * 0.10;
}
else if (purchaseAmount > 1000) {
    discount = purchaseAmount * 0.05;
}
else {
    discount = 0;
}
 
let finalAmount = purchaseAmount - discount;
 
console.log("Original Amount:", purchaseAmount);
console.log("Discount:", discount);
console.log("Final Amount:", finalAmount);
//output:Original Amount: 6000
// Discount: 1200
// Final Amount: 4800
//------------------------------------------------------------------------------------------//
 
//Task 9: Food Inventory System
 
let inventory = ["Rice", "Oil", "Sugar", "Milk", "Egg"];
 
console.log("Initial Inventory:", inventory);
 
inventory.push("Bread");
inventory.push("Butter");
 
inventory.shift();
 
inventory.pop();
 
if (inventory.includes("Milk")) {
    console.log("Milk is available in inventory");
} else {
    console.log("Milk is not available in inventory");
}
 
console.log("Final Inventory:", inventory);
 
//output:
// Initial Inventory: [ 'Rice', 'Oil', 'Sugar', 'Milk', 'Egg' ]
 
// Milk is available in inventory
 
// Final Inventory: [ 'Oil', 'Sugar', 'Milk', 'Egg', 'Bread' ]
 
//-----------------------------------------------------------------------------------------//
 
//Task 10: Hospital Patient Management
 
let patient = {
    patientName: "Rahul",
    age1: 35,
    disease: "Fever",
    doctor: "Dr. Sharma"
};
 
console.log("Patient Details:");
 
for (let key in patient) {
    console.log(key + " : " + patient[key]);
}
 
let { patientName, age1, disease, doctor } = patient;
 
console.log("\nUsing Destructuring:");
console.log("Patient Name :", patientName);
console.log("Age :", age1);
console.log("Disease :", disease);
console.log("Doctor :", doctor);
//output:Patient Details:
// patientName : Rahul
// age1 : 35
// disease : Fever
// doctor : Dr. Sharma
 
// Using Destructuring:
// Patient Name : Rahul
// Age : 35
// Disease : Fever
// Doctor : Dr. Sharma
 
//-----------------------------------------------------------------------------------------//
 
// Task 11: Amazon Order Tracker
 
function sendSMS() {
    console.log("SMS Sent To Customer");
}
 
function placeOrder(callback) {
    console.log("Order Placed Successfully");
   
    callback();
}
 
placeOrder(sendSMS);
 
//output: Order Placed Successfully
// SMS Sent To Customer
//-----------------------------------------------------------------------------------------//
//Task 12: Cashback Offer Generator
 
function* cashbackOffers() {
    yield "10% Cashback";
    yield "20% Cashback";
    yield "Free Delivery";
    yield "Buy 1 Get 1";
}
 
let offers = cashbackOffers();
 
console.log(offers.next().value);
console.log(offers.next().value);
console.log(offers.next().value);
console.log(offers.next().value);
 
//output: { value: '10% Cashback', done: false }
// { value: '20% Cashback', done: false }
// { value: 'Free Delivery', done: false }
// { value: 'Buy 1 Get 1', done: false }
//------------------------------------------------------------------------------------------//
 
//Task 13: Employee Database
 
let employees = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Kavin", salary: 30000 },
    { id: 3, name: "John", salary: 40000 }
];
 
console.log("Employee Names:");
for (let employee of employees) {
    console.log(employee.name);
}
 
let totalSalary = 0;
 
for (let employee of employees) {
    totalSalary += employee.salary;
}
 
console.log("Total Salary Expense:", totalSalary);
 
let highestSalaryEmployee = employees[0];
 
for (let employee of employees) {
    if (employee.salary > highestSalaryEmployee.salary) {
        highestSalaryEmployee = employee;
    }
}
 
console.log("Highest Salary Employee:", highestSalaryEmployee.name);
console.log("Salary:", highestSalaryEmployee.salary);
 
//output: Employee Names:
// Rahul
// Kavin
// John
 
// Total Salary Expense: 95000
 
// Highest Salary Employee: John
// Salary: 40000
//-----------------------------------------------------------------------------------------//
//Task 14: Railway Reservation System
 
let availableSeats = 50;
 
function bookSeats(seatsRequired) {
 
    if (seatsRequired <= availableSeats) {
        availableSeats -= seatsRequired;
 
        console.log("Booking Successful");
        console.log("Seats Booked:", seatsRequired);
        console.log("Available Seats:", availableSeats);
    } else {
        console.log("Booking Rejected");
        console.log("Seats Unavailable");
    }
}
 
bookSeats(10);
bookSeats(20);
bookSeats(25);
 
//output: Booking Successful
// Seats Booked: 10
// Available Seats: 40
 
// Booking Successful
// Seats Booked: 20
// Available Seats: 20
 
// Booking Rejected
// Seats Unavailable
//-----------------------------------------------------------------------------------------//
//Task 15: Mobile Store Billing System
 
let products = {
    Mobile: 15000,
    Laptop: 50000,
    Headphone: 2000,
    Smartwatch: 5000
};
 
let selectedProducts = ["Mobile", "Headphone", "Smartwatch"];
 
console.log("Selected Products:");
for (let product of selectedProducts) {
    console.log(product);
}
 
let totalAmount = 0;
 
for (let product of selectedProducts) {
    totalAmount += products[product];
}
 
console.log("Total Amount:", totalAmount);
 
let gst = totalAmount * 0.18;
 
let finalBill = totalAmount + gst;
 
console.log("GST (18%):", gst);
console.log("Final Bill:", finalBill);
//output:Selected Products:
// Mobile
// Headphone
// Smartwatch
 
// Total Amount: 22000
// GST (18%): 3960
// Final Bill: 25960
//------------------------------------------------------------------------------------------//
 