// debug
class Animal {
    constructor(name) {
        this.name = name;
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }
}
const d = new Dog("Tommy", "Labrador");

// it will not work because super() was after `this.bread` means child setup their properties before parents



/*
Q2. Code: Create a Parent Employee and Children Developer and Manager.

Employee has constructor name, salary, method work() that prints "[name] is working"
Developer extends Employee, overrides work() to print "[name] is writing code", and has own method debug()
Manager extends Employee, overrides work() to print "[name] is managing team", and has own method conductMeeting()
Create 1 Developer + 1 Manager, call work() on both, and also show Polymorphism with a loop over [dev, manager] calling work().
*/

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