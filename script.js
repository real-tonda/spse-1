// originalConsoleLog je vygenerovaný kód od AI jako QOL feature
// Override console.log to display output on the page
const originalConsoleLog = console.log;
const consoleOutput = document.getElementById('console-output');

console.log = function(...args) {
    // Call the original console.log to maintain devtools functionality
    originalConsoleLog.apply(console, args);
    
    // Create a new line element for the console output
    const line = document.createElement('div');
    line.style.marginBottom = '5px';
    line.style.whiteSpace = 'pre-wrap';
    
    // Convert all arguments to strings and join them
    const message = args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
    ).join(' ');
    
    line.textContent = message;
    consoleOutput.appendChild(line);
    
    // Auto-scroll to bottom
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
};

class Book {
    constructor(title, author, price) {
        this.title = title;
        this.author = author;
        this.price = price;
        this.ratings = [];
    }

    description() {
        return this.title + " by " + this.author + ", price: " + this.price + " CZK";
    }

    discount(percent) {
        this.price = this.price - (this.price * percent / 100);
        console.log("Book discounted to " + this.price + " CZK");
    }

    addRating(stars) {
        this.ratings.push(stars);
        console.log("Added rating: " + stars + " stars");
    }

    calculateRating() {
        if (this.ratings.length == 0) {
            return "No ratings";
        }
        let total = 0;
        for (let i = 0; i < this.ratings.length; i++) {
            total += this.ratings[i];
        }
        let avg = total / this.ratings.length;
        return "Average: " + avg + " stars";
    }
}

let book = new Book("Harry Potter", "J.K. Rowling", 300);

console.log("Book description:");
console.log(book.description());

console.log("Adding ratings:");
book.addRating(5);
book.addRating(4);
book.addRating(3);

console.log("Average rating:");
console.log(book.calculateRating());

console.log("Discount:");
book.discount(20);

console.log("New description:");
console.log(book.description());
