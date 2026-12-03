// let carName = "Swift";
// let carSpeed = 0;

// function accelerate(speed) {
//   carSpeed = carSpeed + speed;
//   console.log(carName + " is now at " + carSpeed);
// }

// class Car{
//     constructor(carName, carSpeed){
//         this.carName = carName;
//         this.carSpeed = carSpeed;
//     }

//     accelerate(speed){
//         this.carSpeed += speed;
//         console.log(`${this.carName} is now at ${this.carSpeed}`);
//     }
// }

// const car1 = new Car('Fortuner', 0);
// const car2 = new Car('Safari', 0);

// car1.accelerate(180);
// car2.accelerate(140);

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
        if(this.carSpeed < speed){
            console.log(`${this.carName} is now at 0.`);
            this.carSpeed = 0;
            return;
        }
        this.carSpeed -= speed;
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
