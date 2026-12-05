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

// Abstraction in Code - Another Example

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