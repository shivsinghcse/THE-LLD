# Day 1: Why OOP? Procedural vs OOP

## Why OOPs?

- Procedural code keeps data and functions separate. It works for small scripts, but fails at scale because of 3 reasons: `No Encapsulation`, `No Reusability`, `Hard to Maintain`. OOPs bundles `data + behaviour` together into a `Class`, so each object manages its `own state` safely.

    - Example: Imagine a real product like Flipkart. You have 10,000 users, 5000 products, 1000 orders. If you keep all data and functions separate, it becomes a mess. Anyone can change anyone's data by mistake. You can't tell *which function belongs to which data*.

    - **OOPs** solves this by bundling `data + behaviour` together into one box called an `Object / Class`.

- **Why OOPs : To organize large code, to hide complexity, to reuse code safely, and protect data.**

###  Example: Clean JavaScript Code

- Procedural (BAD for large apps):
    ```js
    // Data is separate from functions - anyone can mess it up
    let account1Balance = 5000;
    let account2Balance = 10000;

    function withdraw(balance, amount) {
    return balance - amount;
    }

    account1Balance = withdraw(account1Balance, 1000);
    console.log(account1Balance); // 4000
    // Problem: What if someone does account1Balance = -9999? No protection.
    ```

- OOPs Way (GOOD):
    ```js
    class BankAccount {
    constructor(owner, balance = 0) {
        this.owner = owner;
        this.balance = balance;
    }

    withdraw(amount) {
        if (amount > this.balance) {
        console.log("Not enough balance");
        return;
        }
        this.balance -= amount;
        console.log(`${this.owner} withdrew ${amount}. New balance: ${this.balance}`);
    }
    }

    const amanAccount = new BankAccount("Aman", 5000);
    const priyaAccount = new BankAccount("Priya", 10000);

    amanAccount.withdraw(1000); // Aman withdrew 1000. New balance: 4000
    priyaAccount.withdraw(2000); // Priya withdrew 2000. New balance: 8000
    ```
- In OOPs, each account protects its *own* balance. `amanAccount` cannot accidentally change `priyaAccount`'s balance.

##  Procedural vs OOP

| Aspect | Procedural Programming | Object-Oriented Programming (OOP) |
|---|---|---|
| **Structure** | Data and functions are separate. | Data and functions are bundled together inside a class. |
| **Example** | `let balance = 5000;`<br>`function withdraw() {}` | `class Account { balance; withdraw() {} }` |
| **Safety** | Data can be accessed and modified directly, e.g., `balance = -9999`. | Encapsulation allows controlled access to data through methods with validation. |
| **Reusability** | Code may need to be repeated for different users. | Write a class once and create multiple objects from it. |
| **Maintenance** | Changes may need to be made in multiple places. | Fixing a bug in the class can benefit all its objects. |
## 4 Pillars of OOPs
- **Encapsulation** - Packing data + methods together, hiding inside details
- **Abstraction** - Show only what is needed, hide how it works
- **Inheritance** - Child reuses Parent's code
- **Polymorphism** - Same method name, different behaviour

### Q1. Theory: In your own words, why would Google or Flipkart NOT use procedural code for their whole app? Give 2 reasons.

- **Answer 1**: Google and Flipkart should not write the procedural code in their app because `Procedural code fails at scale` because of :
    1. **`No Encapsulation`**: data and functions are separate so `anyone can change anyone's data`
    2. **`No Reusability`**: you have to copy paste logic for every action(user/product)
    3. **`Hard to Maintain`**: one small change can break 100 things (places).

### Q2. Code - Convert this procedural code to OOP:
```js
let carName = "Swift";
let carSpeed = 0;

function accelerate(speed) {
  carSpeed = carSpeed + speed;
  console.log(carName + " is now at " + carSpeed);
}
```
- Create a Car class with constructor(name), property speed, and method accelerate(speed). Then create 2 cars and accelerate them separately.
-  Just add a brake(speed) method that decreases speed but never goes below 0.

```js
class Car{
    constructor(carName){
        this.carName = carName;
        this.carSpeed = 0;
    }

    
    accelerate(speed){
        if(speed <= 0){
            console.log(`Speed can not be ${speed}.`);
            return;
        }
    
        this.carSpeed += speed;
        console.log(`${this.carName} is now at ${this.carSpeed}`);
    }

    brake(speed){
        if(speed <= 0){
            console.log(`Invalid speed.`);
            return;
        }
        
        this.carSpeed = Math.max(0, this.carSpeed - speed);
        console.log(`${this.carName} is now at ${this.carSpeed}.`)
    }
}

const car1 = new Car('Fortuner');
const car2 = new Car('Safari');
const car3 = new Car('Alto');

car1.accelerate(180);
car1.brake(50)
car2.accelerate(140);
car2.brake(-150);
car2.brake(150)
car3.accelerate(-140);

```

### Q3. Think: If you have 100 users in an app, why is it better to create 100 objects from ONE User class, instead of writing 100 separate sets of variables?

- To create a 100 users from a *user* class is *better* because class provide **blueprint** and we can create actual **objects** from them like we creating users from *user* class.
- It provide code **reusability** (means respecting **DRY** principle) and **maintainability** and code become extensible like i have to change at only one place not 100.

## Key Vocabulary (Use these words)
- **Class = Blueprint, Object = House** made from blueprint
- **DRY** = Don't Repeat Yourself - Write logic once in Class
- **Encapsulation** = Packing data + methods together
- **State** = Data inside object (e.g., `this.carSpeed`)
- **Behaviour** = Methods of object (e.g., `accelerate()`, `brake()`)

## The Perfect Code Pattern (Memorize this structure)
```js
class Car {
  constructor(carName) {
    this.carName = carName;
    this.carSpeed = 0; // 1. Default state INSIDE constructor, don't take from caller
  }

  accelerate(speed) {
    if (speed <= 0) { // 2. Always validate input
      console.log("Invalid speed");
      return;
    }
    this.carSpeed += speed; // 3. Update state
    console.log(`${this.carName} is now at ${this.carSpeed}`); // 4. Log = State (never lie)
  }

  brake(speed) {
    if (speed <= 0) {
      console.log("Invalid speed");
      return;
    }
    // 5. Handle edge case: Never let state go negative
    this.carSpeed = Math.max(0, this.carSpeed - speed);
    console.log(`${this.carName} is now at ${this.carSpeed}`);
  }
}

const car1 = new Car('Fortuner'); // Each object has its OWN state
car1.accelerate(180);
car1.brake(200); // Becomes 0, not -20
```

## 3 Golden Rules for LLD Interviews
1. **Don't trust the caller**: Set default state inside constructor. `new Car('Fortuner')` not `new Car('Fortuner', 0)`

2. **Always validate**: Check `speed <= 0` before changing state.

3. **Log == State**: If you print "speed is 0", you **MUST** have done `this.carSpeed = 0` before printing

> **Question: What happens if you don't validate?**
- State becomes invalid, e.g., negative speed/balance. Then every other function breaks.


# Day 2: Objects, Classes, Constructor, this

## Class:
- `class` is a factory / blueprint to create many similar Objects.

    ```js
    class ClassName{
        constructor(){
            // code
        }

        // code
    }
    ```

## Objects:
- Objects are the actual things created from the class.
- Objects in JS store data in `key: value` pairs.

    ```js
    const user = {
        name: "Aman",
        age: 22
    };

    // how to create object from class
    const objectName = new class(arguments);
    ```
## Constructor
- `Constructor` is just a special function inside the Class that runs automatically when you create a new Object.
- Its job is to set up the starting / initial state.

## `this`
- `this` refers to current object.
- `this` means: this particular object that I'm working on right now.

```js
const car1 = new Car("Fortuner"); // here this refers to car1 object
const car2 = new Car("Thar"); // here this refers to car2 object
```
## What happens when you create an Object from class
```js
class User {
  // Constructor runs AUTOMATICALLY when you do `new User(...)`
  constructor(name, age) {
    // `this` = the new object being created right now
    this.name = name;
    this.age = age;
    this.isActive = true; // Default state - we set it, caller doesn't
  }

  // Method - behaviour
  introduce() {
    // `this.name` means "THIS object's name"
    console.log(`Hi, I am ${this.name}, age ${this.age}`);
  }
}

// Creating objects from the Class
const user1 = new User("Aman", 22);
const user2 = new User("Priya", 25);

user1.introduce(); // Hi, I am Aman, age 22
user2.introduce(); // Hi, I am Priya, age 25

console.log(user1.name); // Aman
console.log(user2.name); // Priya
```

- When you write `new User("Aman", 22)`
    1. JS creates an empty object `{}`
    2. It calls the `constructor("Aman", 22)`
    3. Inside constructor `this` points to that empty object, and fills `this.name` = "Aman"
    4. It returns that filled object and store it in `user1`
> No `new` means `no object`, If you forget `new`, `this` will be `undefined` and your code breaks.

```js
class Counter {
  constructor() {
    this.count = 0;
  }
  increment() {
    this.count++;
    console.log(this.count);
  }
}

const c1 = new Counter();
c1.increment(); // 1 - `this` is c1, correct

const myFunc = c1.increment;
myFunc(); // BUG! `this` is lost. In strict mode, error. In normal mode, NaN / undefined.
```
> `this` depends on **How you call the function**, not where you wrote it.
```js
c1.increment()
// this is c1
myFunc()
// this is lost
```

# Day 3: Encapsulation + Abstraction

## Encapsulation 
- Encapsulation means `Packing + Protecting`.
- Pack `data + methods` together in a class, and protect the data so nobody outside can mess with it directly.

## Abstraction 
- Abstraction means Hiding complexity, Showing only what matters.

## Encapsulation vs Abstraction
> Encapsulation is HOW you hide (using private variables). Abstraction is WHAT you hide (the complex details).

## Private variable 
- We do Encapsulation with private variables
- Private variable starts with `#`
- If a variable starts with `#`, only methods inside the `class` can touch it. Outside code cannot.

```js
class BankAccount {
    // #balance is PRIVATE - outside code cannot do account.#balance
    #balance;
    #pin;

    constructor(owner, pin, initialBalance){
        this.owner = owner;
        this.#pin = pin;
        this.#balance = initialBalance;
    }

    // PUBLIC methods - this is the Abstraction (simple interface)

    withdraw(amount, enteredPin){
        if(enteredPin != this.#pin){
            console.log(`Wrong PIN`);
            return;
        }

        if(amount <= 0 || amount > this.#balance){
            console.log(`Invalid amount`);
            return;
        }

        this.#balance = this.#balance - amount;
        console.log(`Withdrawn ${amount}. Balance: ${this.#balance}`);
    }

    // Getter - safe way to SEE balance without changing it
    getBalance(enteredPin){
        if(enteredPin != this.#pin){
            return `Wrong PIN`;
        }
        return this.#balance;
    }
}

const acc = new BankAccount("Ashutosh Singh", 1432, 5000);

acc.withdraw(1200, 1432)
acc.withdraw(1200, 1234)



// console.log(acc.#balance); // SyntaxError: Private field '#balance' must be declared
console.log(acc.balance) // undefined - because real balance is #balance, not balance

console.log(acc.getBalance(1432)) // 3800 - Safe way to see it
console.log(acc.getBalance(1235)) // Wrong PIN
```


- Abstraction in Code - Another Example

```js
class CoffeeMachine{
    // User only calls this ONE simple method
    makeCofee(type){
        this.#boilWater();
        this.#grindBeans();
        this.#brew(type);
        console.log(`Your ${type} is ready!`);
    }

    // All complex steps are PRIVATE - user doesn't need to see them

    #boilWater(){
        console.log(`Water boiling...`);
    }

    #grindBeans(){
        console.log(`Grinding beans...`)
    }

    #brew(type){
        console.log(`Brewing ${type}...`)
    }
}

const machine = new CoffeeMachine('Cappuccino');

machine.makeCofee() // User sees only makeCoffee(), not the 3 complex steps inside
```


### Q1. Theory: In your own words, what's the difference between Encapsulation and Abstraction? Use ATM or CoffeeMachine analogy.
- Encapsulation tells that HOW to hide and Abstraction tells WHAT to hide.
- Encapsulation bundle `data+function` together and put it into a class, to provide saftey, so another data is not able to manipulate other.
- Abstraction hides the complexity (behind the scene working / complex working)
- For example ATM hides the money and gives you methods for withdraw(), checkBalance(), resetPin() etc this is encapsulation, how to count money is abstraction.

### Q2.  Code: Create a Student class with Encapsulation.
/*
- Private fields: #marks, #name
- Constructor takes name, sets #marks = 0
- Method addMarks(marks) -> if marks < 0 or > 100, reject. Else add to #marks but #marks should never go above 100 (use Math.min like we did for Car).
- Getter getMarks() -> returns #marks
- Create a student, try to add 150 marks, try to hack with student.#marks = 999, see what happens.
*/

```js
class Student{
  #marks;
  #name;
  constructor(name){
    this.#name = name;
    this.#marks = 0;
  }

  addMarks(marks){
    if(marks < 0 || marks > 100){
      console.log(`Invalid marks!`);
      return;
    }
    this.#marks = Math.min(100, this.#marks+marks);
    console.log(`Marks of ${this.#name} is ${this.#marks}`);
  }

  getMarks(){
    return this.#marks;
  }
}

const s1 = new Student("Shiv");
s1.addMarks(50); 
s1.addMarks(80); 
s1.getMarks() // 100
// s1.#marks = 999; // SyntaxError: Private field '#marks' must be declared in an enclosing class
```


### Q3. Think: Why do we use a Getter (getBalance()) instead of just making balance public? Give 2 reasons.
- If we make `balance` public it can be `mutated` out side of the class.
- With a Getter, I can add validation / logic later. For example, getBalance(pin) checks PIN before showing balance. If balance was public, I can't check PIN — anyone can just read it. `Getter = Controlled Access`.

# Day 4: Inheritance and Polymorphism

## Inheritance
- `Child reuses Parent's code`
- If you have a `Vehicle` class with `start()` and `stop()`, a `Car` and a `Bike` don't need to write those again. They just inherit them from `Vehicle` and add their own special things.

## Polymorphism 
- `Same method name, different behaviour.`
- `Vehicle` has `makeSound()`. `Car` says "Beep Beep", `Bike` says "Vroom Vroom". `Same method name, different output`. The caller just calls `makeSound()`, it doesn't care which vehicle it is.

> In JS we do Inheritance with `extends` and `super()`.
> extends = Child inherits from Parent
> `super()` = Call Parent's constructor

```js
// PARENT class
class Vehicle {
  constructor(brand) {
    this.brand = brand;
  }

  start() {
    console.log(`${this.brand} started`);
  }

  // This method will be OVERRIDDEN by children - Polymorphism
  makeSound() {
    console.log("Some generic sound");
  }
}

// CHILD 1 - inherits from Vehicle
class Car extends Vehicle {
  constructor(brand, seats) {
    super(brand); // MUST call super() first - it calls Parent's constructor
    this.seats = seats;
  }

  // Polymorphism: Same name, different behaviour
  makeSound() {
    console.log(`${this.brand} Car says: Beep Beep!`);
  }

  // Child's own method
  openSunroof() {
    console.log("Sunroof opened");
  }
}

// CHILD 2
class Bike extends Vehicle {
  constructor(brand) {
    super(brand);
  }

  makeSound() {
    console.log(`${this.brand} Bike says: Vroom Vroom!`);
  }
}

const myCar = new Car("Fortuner", 7);
const myBike = new Bike("Royal Enfield");

myCar.start();      // Fortuner started - Inherited from Parent, no need to rewrite
myBike.start();     // Royal Enfield started - Inherited

myCar.makeSound();  // Fortuner Car says: Beep Beep! - Overridden
myBike.makeSound(); // Royal Enfield Bike says: Vroom Vroom! - Overridden

// Polymorphism in action: Same loop, different behaviour
const vehicles = [myCar, myBike];
for (const v of vehicles) {
  v.makeSound(); // JS automatically calls the RIGHT version
}
```
- 2 Rules Interviewers Always Ask:

  - Why must `super()` be first? Because Parent must set up its part `(this.brand)` before Child adds its own part `(this.seats)`. If you use this before `super()`, JS throws an `error: Must call super constructor before accessing 'this'`.
  - What is Method Overriding? When Child writes a method with the same name as Parent, Child's version wins. That's Polymorphism.

## Polymorphism with instanceof
```js
console.log(myCar instanceof Car);     // true
console.log(myCar instanceof Vehicle);  // true - because Car extends Vehicle
console.log(myBike instanceof Car);     // false
```

> Inheritance is about **reusing** code. Polymorphism is about **redefining** code. Inheritance: Car uses Vehicle.start() as-is. Polymorphism: Car and Bike both have makeSound(), but with different behaviour.

```js
class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    work() {
        console.log(`${this.name} is working.`)
    }
}

class Developer extends Employee {
    constructor(name, salary) {
        super(name, salary)
    }

    work() {
        console.log(`${this.name} is writing code`)
    }

    debug() {
        console.log(`debugging...`)
    }
}

class Manager extends Employee {
    constructor(name, salary) {
        super(name, salary)
    }

    work() {
        console.log(`${this.name} is managing team`)
    }

    conductMeeting() {
        console.log(`Conducting meeting...`)
    }
}

const dev1 = new Developer("Shiv", 90000)
const man1 = new Manager("Sweta", 120000)

dev1.work()
man1.work()

const employees = [dev1, man1];
for(let employee of employees){
    employee.work()
}

console.log(dev1.salary)
console.log(man1.salary)
```

> Interviewer Rule: Child constructor must accept everything Parent needs, and pass it via super().


