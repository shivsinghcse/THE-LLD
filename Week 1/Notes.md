# Day 1: Why OOP? Procedural vs OOP

## Why OOPs?

- Procedural code keeps data and functions separate. It works for small scripts, but fails at scale because of 3 reasons: `No Encapsulation`, `No Reusability`, `Hard to Maintain`. OOPs bundles `data + behaviour` together into a `Class`, so each object manages its `own state` safely.

    - Example: Imagine a real product like Flipkart. You have 10,000 users, 50,000 products, 1000 orders. If you keep all data and functions separate, it becomes a mess. Anyone can change anyone's balance by mistake. You can't tell which function belongs to which data.

    - OOPs solves this by bundling data + behaviour together into one box called an `Object / Class`.

- **Why OOPs : To organize large code, to hide complexity, and to reuse code safely, and protect data.**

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


