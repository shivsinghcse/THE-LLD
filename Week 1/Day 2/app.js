/*
Q2. Code: Create a Book class.

- Constructor takes title and author, and sets isBorrowed = false by default
- Method borrow() -> if already borrowed, print "Already borrowed", else set isBorrowed = true and print "You borrowed "[title]
- Method returnBook() -> set isBorrowed = false and print "You returned "[title]
- Create 2 books and test: borrow book1 twice, then return it.
*/

class Book{
    constructor(title, author){
        this.title = title;
        this.author = author;
        this.isBorrowed = false; // Default state inside class
    }

    borrow(){
        if(this.isBorrowed){
            console.log(`Already borrowed.`)
            return;
        }
        this.isBorrowed = true
        console.log(`You borrowed "${this.title}"`)
    }

    returnBook(){
        if(!this.isBorrowed){
            console.log(`"${this.title}" was not borrowed.`)
        }

        this.isBorrowed = false;
        console.log(`You returned "${this.title}"`)
    }
}

const book1 = new Book("The Guide", "R. K. Narayan")
const book2 = new Book("Pride and Prejudice", "Jane Austen")

book1.borrow()
book1.borrow()
book1.returnBook()


// Think / Debug: What will this print and why?

class Dog {
  constructor(name) 
  { 
    this.name = name; 
   }

  bark() {
    console.log(`${this.name} says Woof!`); 
    }
}
const d1 = new Dog("Tommy");
// const barkFn = d1.bark; // here this lost we can not call like this 
// barkFn();
d1.bark()