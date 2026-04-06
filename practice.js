"use strict";

// CLOCK:

// let curr = new Date(2025, 9, 18, 11, 59, 50);
// let format = 24;

// const getTime = (date, format) => {
//     if (format === 12) {
//         return `${date.getHours() == 12 ? 12 : date.getHours() % 12}:${String(
//             date.getMinutes()
//         ).padStart(2, 0)}:${String(date.getSeconds()).padStart(2, 0)} ${
//             date.getHours() >= 12 ? "PM" : "AM"
//         }`;
//     } else {
//         return `${String(date.getHours()).padStart(2, 0)}:${String(
//             date.getMinutes()
//         ).padStart(2, 0)}:${String(date.getSeconds()).padStart(2, 0)}`;
//     }
// };

// TIMER

// Year-(0-indexed Month)-Date
// let date = new Date(
//     ...prompt("Enter Date:")
//         .split("-")
//         .map((curr) => {
//             return Number(curr);
//         })
// );
// console.log(date);

// let x = Math.floor((date.getTime() - Date.now()) / 1000);
// const countdown = setInterval(() => {
//     if (x === 0) {
//         console.log("Time's up! 🎉");
//         clearInterval(countdown);
//         return;
//     }
//     console.log(
//         `${Math.floor(x / (24 * 60 * 60))} : ${
//             Math.floor(x / (60 * 60)) % 24
//         } : ${Math.floor(x / 60) % 60} : ${x % 60}`
//     );
//     x--;
// }, 1000);

// STOPWATCH

// const startButton = document.querySelector(".start");
// const stopButton = document.querySelector(".stop");
// const resetButton = document.querySelector(".reset");
// const hours = document.querySelector(".hours");
// const minutes = document.querySelector(".minutes");
// const seconds = document.querySelector(".seconds");
// const milliseconds = document.querySelector(".milliseconds");

// let x = 0, timer = -1;

// const updateTime = () => {
//         hours.textContent = String(Math.floor(x / (60 * 60 * 100)) % 24).padStart(2, 0);
//         minutes.textContent = String(Math.floor(x / (60 * 100)) % 60).padStart(2, 0);
//         seconds.textContent = String(Math.floor(x / 100) % 60).padStart(2, 0);
//         milliseconds.textContent = String(x % 100).padStart(2, 0);
// };
// const stopTimer = () => {
//     clearInterval(timer);
//     timer = -1;
// }
// const startTimer = () => {
//     if (timer === -1) {
//         timer = setInterval(() => {
//             x++;
//             updateTime();
//         }, 10);
//     }
// }
// stopButton.addEventListener("click", () => {
//     stopTimer();
// });

// startButton.addEventListener("click", () => {
//     startTimer();
// });
// resetButton.addEventListener("click", () => {
//     x = 0;
//     stopTimer();
//     updateTime();
// });

// 1.

// const BankAccount = function(owner, balance) {
//     this.owner = owner;
//     this.balance = balance;
// }
// BankAccount.prototype.deposit = function(amount) {
//     this.balance += amount;
//     console.log(`New Balance: ${this.balance}`);
// }
// BankAccount.prototype.withdraw = function(amount) {
//     if (amount > this.balance) {
//         console.log(`Insufficient Funds! ---- Balance: ${this.balance}`);
//         return;
//     }
//     this.balance -= amount;
//     console.log(`New Balance: ${this.balance}`);
// }

// BankAccount.prototype.getDetails = function() {
//     console.log(`Onwer: ${this.owner}\nBalance: ${this.balance}`);
// }

// const umair = new BankAccount("Umair", 1000);
// const huzaifa = new BankAccount("Huzaifa", 2000);
// const anwar = new BankAccount("Anwar", 3000);

// umair.deposit(1000);
// umair.getDetails();

// huzaifa.withdraw(2500);
// huzaifa.getDetails();

// anwar.getDetails();
// anwar.deposit(50000);
// anwar.getDetails();

// 2.

// const Vehicle = function (type) {
//     this.type = type;
// };
// Vehicle.prototype.start = function() {
//     console.log(`Car started!`);
// };
// Vehicle.prototype.stop = function() {
//     console.log(`Car stopped!`);
// }

// const Car = function(type, brand) {
//     this.brand = brand;
//     Vehicle.call(this, type);
// };
// Car.prototype = Object.create(Vehicle.prototype);
// Car.prototype.constructor = Car;

// Car.prototype.drive = function() {
//     console.log(`${this.brand} ${this.type} Car driving!`);
// }
// const ElectricCar = function(brand) {
//     Car.call(this, "Electric", brand);
// };

// ElectricCar.prototype = Object.create(Car.prototype);
// ElectricCar.prototype.constructor = ElectricCar;

// ElectricCar.prototype.charge = function() {
//     console.log(`${this.brand} ${this.type} Car charged!`);
// }

// const tesla = new ElectricCar("Audi");

// tesla.start();
// tesla.stop();
// tesla.drive();
// tesla.charge();

// console.log("");

// const corolla = new Car("Petrol", "Toyota");
// corolla.start();
// corolla.stop();
// corolla.drive();

// 3.

// const Shape = function(color) {
//     this.color = color;
// }
// Shape.prototype.describe = function() {
//     console.log(`A Shape of color ${this.color}`);
// }
// const Rectangle = function(height, width, color) {
//     this.width = width;
//     this.height = height;
//     Shape.call(this, color);
// }
// Rectangle.prototype = Object.create(Shape.prototype);
// Rectangle.prototype.constructor = Rectangle;

// Rectangle.prototype.area = function() {
//     return this.height*this.width;
// }

// Rectangle.prototype.describe = function() {
//     console.log(`A Rectangle of\nHeight: ${this.height}\nWidth: ${this.width}\nColor: ${this.color}`);
// }

// const Square = function(side, color) {
//     Rectangle.call(this, side, side, color);
// }
// Square.prototype = Object.create(Rectangle.prototype);
// Square.prototype.constructor = Square;

// Square.prototype.describe = function() {
//     console.log(`A Square of:\nHeight: ${this.height}\nWidth: ${this.width}\nColor: ${this.color}`);
// }

// const sq = new Square(4, "Blue");
// sq.describe();
// console.log(sq.area());

// const rect = new Rectangle(3, 4, "Orange");
// rect.describe();
// console.log(rect.area());

// 4.

// class Temperature {
//     constructor(temp) {
//         this.temp = temp;
//     }
//     set fahrenheit(temp) {
//         this.temp = (temp-32)/1.8;
//     }
//     get fahrenheit() {
//         return 1.8*this.temp + 32;
//     }
// };

// const t = new Temperature(0);
// t.fahrenheit = 219.92;
// console.log(t.fahrenheit);
// console.log(t.temp);
// t.temp = 0;
// console.log(t.fahrenheit);

// 5.

// class MathUtils {
//     static isPrime(num) {
//         if (num < 2)
//                 return false;
//         for (let i = 2; i*i <= num; i++) {
//             if (num%i === 0)
//                 return false;
//         }
//         return true;
//     }
//     static isEven(num) {
//         return num%2 === 0;
//     }
// }

// 6.

// class Book {

//     constructor(title, author, copies) {
//         this.title = title;
//         this.author = author;
//         this.copies = Math.abs(copies);
//     }
//     get availability() {
//         if (this.copies <= 0) {
//             return "Out of stock!";
//         } else if (this.copies <= 5) {
//             return "Limited!";
//         }
//         return "Available";
//     }
// };

// class Library {
//     constructor() {
//         this.books = [];
//     }
//     static compareBooks(a, b) {
//         return a.author > b.author ? b : a;
//     }
//     addBook(b) {
//         this.books.push(b);
//     }
//     findBook(title) {
//         for (const book of this.books) {
//             if (book.title === title) {
//                 return book;
//             }
//         }
//         return null;
//     }
// };

// const a = new Book("A. The Tower of PISA", "Umair Anwar", 50);
// const b = new Book("B. The Tower of PISA", "Abdul Raffay", 75);
// const c = new Book("C. The Tower of PISA", "Huzaifa Saleh", 100);
// const lib = new Library();

// console.log(Library.compareBooks(c,b));

// lib.addBook(a);
// lib.addBook(b);

// console.log(lib.findBook(c.title));
// console.log(lib.findBook(a.title));
// console.log(lib.findBook(b.title));
// console.log(lib.findBook(a.title));

// const Car = function(make, speed) {
//     this.make = make;
//     this.speed = speed;
// }
// Car.prototype.accelerate = function() {
//     this.speed += 20;
//     this.showSpeed();
// }
// Car.prototype.brake = function() {
//     this.speed -= 10;
//     this.speed = Math.max(this.speed, 0);
//     this.showSpeed();
// }
// Car.prototype.showSpeed = function() {
//     console.log(`${this.make} is going at ${this.speed} km/h`);
// }
// const EV = function(make, speed, charge) {
//     Car.call(this, make, speed);
//     this.charge = charge;
// }

// EV.prototype = Object.create(Car.prototype);
// EV.prototype.constructor = EV;

// EV.prototype.accelerate = function() {
//     this.charge -= 1;
//     Car.prototype.accelerate.call(this);
// }
// EV.prototype.showSpeed = function() {
//     console.log(`${this.make} is going at ${this.speed} km/h with a charge of ${this.charge}%`);
// }
// EV.prototype.chargeBattery = function(chargeTo) {
//     this.charge = Math.min(100, chargeTo);
// }

// const tesla = new EV("Tesla", 120, 50);
// tesla.accelerate();
// tesla.brake();
// tesla.chargeBattery(99);
// tesla.accelerate();

// class Car {
//     constructor(make, speed) {
//         this.make = make;
//         this.speed = speed;
//     }
//     accelerate() {
//         this.speed += 20;
//         this.showSpeed();
//     }
//     brake() {
//         this.speed -= 10;
//         this.speed = Math.max(this.speed, 0);
//         this.showSpeed();
//     }
//     showSpeed() {
//         console.log(`${this.make} is going at ${this.speed} km/h`);
//     }
// }

// class EV extends Car {
//     #charge;
//     constructor(make, speed, charge) {
//         super(make, speed);
//         this.#charge = charge;
//     }
//     accelerate() {
//         this.#charge -= 1;
//         super.accelerate.call(this);
//         return this;
//     }
//     showSpeed() {
//         console.log(`${this.make} is going at ${this.speed} km/h with a charge of ${this.#charge}%`);
//     }
//     chargeBattery(chargeTo) {
//         this.#charge = Math.min(100, chargeTo);
//         return this;
//     }
//     get charge() {
//         return this.#charge;
//     }
//     static describe() {
//         console.log("This is an EV Car!");
//     }
// }

// const tesla = new EV("Tesla", 120, 50);
// tesla.accelerate();
// tesla.brake();
// tesla.chargeBattery(99);
// tesla.accelerate();
// tesla.chargeBattery(100).accelerate().accelerate().chargeBattery(100).brake();
// EV.describe();












// Retreving Actual Child Objects after getting from localStorage

// class Person {
//     constructor(name, phone) {
//         this.name = name;
//         this.phone = phone;
//     }
//     introduce() {
//         console.log(`Hello, My name is ${this.name}`);
//     }
// };
// class Faculty extends Person {
//     type = "faculty"
//     constructor(name, post, phone) {
//         super(name, phone);
//         this.post = post;
//     }
//     introduce() {
//         console.log(`Hello, My name is ${this.name} and I'm a ${this.post}`);
//     }
// };
// class Student extends Person {
//     type = "student";
//     constructor(name, reg, phone) {
//         super(name, phone);
//         this.reg = reg;
//     }
//     introduce() {
//         console.log(`Hello, My name is ${this.name} and Reg Number is ${this.reg}`);
//     }
// };

// let persons = [];
// const phones = ["1234", "4567", "2342", "5434"];
// const names = ["Umair", "Rayyan", "Huzaifa", "Mudassir"];
// const posts = ["Research Associate", "Asst. Professor"];
// const reg = ["2024641", "2024235"];

// for (let i = 0; i < 4; i++) {
//     if (i%2 == 0) {
//         persons.push(new Student(names[i], reg[Math.floor(i/2)], phones[i]));
//     } else {
//         persons.push(new Faculty(names[i], posts[Math.floor(i/2)], phones[i]));
//     }
// }

// function printPersons(persons) {
//     persons.forEach((person) => {
//         console.log(person);
//     });
//     console.log("");
//     console.log("");
// }

// // printPersons(persons);

// // Sorting: First students, then faculty

// persons.sort((a, b) => {
//     if (a.type == "faculty" && b.type == "student") {
//         return 1;
//     } else {
//         return -1;
//     }
// });

// // printPersons(persons);

// // Sorting: Students in ascending reg no.
// persons.sort((a, b) => {
//     if (a.type == "student" && b.type == "student") {
//         return Number(a.reg) < Number(b.reg);
//     }
//     return 1;
// });

// function setItems() {
//     localStorage.setItem("persons", JSON.stringify(persons));
// }

// function getItems() {
//     let temp = JSON.parse(localStorage.getItem("persons"));
//     persons = [];
//     for (const person of temp) {
//         if (person.type == "student") {
//             persons.push(new Student(person.name, person.reg, person.phone));
//         } else {
//             persons.push(new Faculty(person.name, person.post, person.phone));
//         }
//     }
// }

// printPersons(persons);
// setItems();
// getItems();
// printPersons(persons);














// ASYNC JS : PROMISES, ASYNC/AWAIT ....

// fetch(`https://restcountries.com/v3.1/name/pakistan`)
//     .then(country => country.json())
//     .then(country => country[0])
//     .then(country => {
//         console.log(country);
//         return fetch(`https://restcountries.com/v3.1/alpha/${country.borders[0]}`);
//     })
//     .then(country => country.json())
//     .then(country => country[0])
//     .then(country => console.log(country))
//     .catch(() => {
//         console.log("No country found!");
//     })

// new Promise((resolve, reject) => {
//     reject("NO");
// }).then(val => console.log(`Resolved Value: ${val}`)) // won't run as we have rejected the value
//   .catch(val => console.log(`Rejected Value: ${val}`))
// //   .then(val => console.log(`Resolved Value: ${val}`)) // however this .then() can run becuase we've succesfully catched the rejected value now.
//   .then(() => {
//       return new Promise((resolve, reject) => {
//           resolve("YES");
//         })
//   }).then(val => console.log(`Resolved Value: ${val}`)) // won't run as we have resolved the value in new promise
//     .catch(val => console.log(`Rejected Value: ${val}`))
//  .finally(() => console.log(`Chain Ended`));


















// CODING CHALLANGE 1

// function whereAmI(lat, lng) {
//     const url = `https://geocode.maps.co/reverse?lat=${lat}&lon=${lng}&api_key=68e7c16c1d095842244903aof97f095`;
//     fetch(url)
//         .then((data) => {
//             if (!data.ok) {
//                 throw new Error("Couldn't get your city!");
//             }
//             return data.json();
//         })
//         .then((data) => {
//             console.log(
//                 `You are currently in ${data.address.city}, ${data.address.country}.`
//             );
//             return data;
//         })
//         .then(data => {
//             return fetch(
//                 `https://restcountries.com/v3.1/name/${data.address.country}`
//             );
//         })
//         .then((data) => {
//             if (!data.ok)
//                 throw new Error("Couldn't get your country's capital");
//             return data.json();
//         })
//         .then((data) => data[0])
//         .then((data) => {
//             console.log("Your Country's Capital: ", ...data.capital);
//         })
//         .catch((err) => {
//             console.error(`Couldn't found your country. ${err}`);
//         });
// }

// // Due to limitation of API calls: 1 call / sec
// whereAmI(52.508, 13.381);
// setTimeout(() => whereAmI(19.037, 72.873), 1000);
// setTimeout(() => whereAmI(-33.933, 18.474), 2000);













// function randomDecide() {
//     return new Promise((resolve, reject) => {
//         if (Math.random() <= 0.7)
//             resolve("Promise Resolved");
//         else
//             reject("Promise Rejected");
//     });
// }

// for (let i = 1; i <= 3; i++) {
//     randomDecide()
//         .then(data => console.log(data))
//         .catch(err => console.error(err))
//         .finally(() => console.log(""));
// }











// function getUser() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("User Fetched");
//         }, 1000);
//     });
// }
// function getPosts() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             reject("Couldn't Fetch Posts");
//         }, 1000);
//     });
// }
// function getComments() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Comments Fetched");
//         }, 1000);
//     });
// }

// getUser()
//     .then(data => {
//         console.log(data);
//         return getPosts();
//     }).then(data => {
//         console.log(data);
//         return getComments();
//     }).then(data => {
//         console.log(data);
//     }).catch(err => {
//         console.error(err);
//     });










// NOTE THE ORDER AND GIVE THE REASON


// HINT: MICROTASKS QUEUE, CALLBACK QUEUE, WEBAPI ENVIRONMENT,
// CALL STACK and Relation between them during
// asynchronus Execution of code in JS

// console.log("Test Start!");
// setTimeout(() => console.log("Timeout"), 0);
// Promise.resolve("Promise resolved").then(mess => console.log(mess));

// // Just to cause some delay
// for (let i = 0; i < 1e9; i++) {}

// console.log("Test End!");












// Promisifying GEOLOCATION API:

// function getCordinates() {
//     return new Promise((resolve, reject) => {
//         navigator.geolocation.getCurrentPosition((pos) => {
//             resolve({lat: pos.coords.latitude, lng: pos.coords.longitude});
//         }, () => {
//             reject(new Error("Couldn't fetch user location!"));
//         });
//     });
// }
// getCordinates().then(({lat, lng}) => console.log(lat, lng));













// CODING CHALLANGE: IMAGE EXERCISE


// const delay = 2 * 1000;
// const imgContainer = document.querySelector(".img-container");

// function createImg() {
//     const element = document.createElement("img");
//     element.classList.add("img");
//     imgContainer.insertAdjacentElement("afterbegin", element);
//     return element;
// }
// function wait(seconds) {
//     return new Promise((resolve, reject) => {
//         setTimeout(resolve, seconds);
//     });
// }

// new Promise((resolve, reject) => {
//     const img = createImg();
//     if (!img) {
//         reject(new Error("Image couldn't be loaded!"));
//         return;
//     }

//     img.src = "mountain.jpeg";
//     img.addEventListener("load", () => {
//         setTimeout(() => {
//             img.style.display = "none";
//             resolve(img);
//         }, delay);
//     });

// }).then(img => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(img);
//         }, delay);
//     });
// }).then(img => {
//     img.src = "ring.webp";
//     img.style.display = "block";
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(img);
//         }, delay);
//     });
// }).then(img => {
//     img.style.display = "none";
// });













function wait(seconds) {
    return new Promise(resolve => setTimeout(resolve, seconds * 1000));
}



// SIMULATING LATE ADDITION

// const add = async function (a, b) {
//     await wait(2);
//     return a+b;
// };

// (async function() {
//     const res = await add(3,4);    
//     console.log("Total:", res);
// })();















// SIMULATING THE FETCHING OF USER


// const delay = 2;

// const getName = async function() {
//     await wait(delay);
//     return "Umair";
// }

// const getAge = async function() {
//     await wait(delay);
//     return 19;
// }

// const getReg = async function() {
//     await wait(delay);
//     return 2024641;
// }


// const getStudent = async function() {
//     const name = await getName();
//     const age = await getAge();
//     const reg = await getReg();
//     console.log(name, age, reg);
// }

// getStudent();














/*
    SIMULATING A NETWORK CONNECTION WHICH FAILS 50% 
    OF THE TIME AND RETRIES TO CONNECT AGAIN....
*/


// function tryToConnect() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (Math.random() < 0.5) {
//                 resolve("Network connected!");
//             } else {
//                 reject(new Error("Network failed!"));
//             }
//         }, 500);
//     });
// }

// const connect = async function() {
//     try {
//         const prom = await tryToConnect();
//         console.log(prom);
//     } catch(err) {
//         console.error(err);
//         connect();
//     }
// }

// connect();










// CODING CHALLANGE #3

// const container = document.querySelector(".img-container");

// function createImage(path) {
//     return new Promise((resolve, reject) => {
//         const elem = document.createElement("img");
//         elem.src = path;
//         elem.addEventListener("load", () => {
//             resolve(elem);
//         });
//         elem.addEventListener("error", () => {
//             reject(elem);
//         });
//     });
// }

// async function loadAll(paths = []) {
//     const imgs = paths.map(async (path) => await createImage(path));
//     let elements = await Promise.allSettled(imgs);
//     elements = elements.map((img) => img.value);

//     elements.forEach((img) => {
//         container.append(img);
//         img.classList.add("parallel");
//     });
// }

// loadAll(["mountain.jpeg", "ring.webp"]);

// const obj = {
//     name: "Umair",
//     fatherName: "Anwar",
//     age: 18,
//     greet() {
//         console.log(`Hello, I'm ${this.name} S/O ${this.fatherName}`);
//     }
// }