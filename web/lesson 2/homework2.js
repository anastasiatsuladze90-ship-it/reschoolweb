class BankAccount {
    constructor(name, balance) {
        this.name = name;
        this.balance = balance;
        this.TransactionHistory = [];
    };
    deposit(amount) {
        this.balance = this.balance + amount;
        this.TransactionHistory.push(`you deposited ${amount}`)
        return (`${this.name}, you ${this.balance}`);
    };
    withdraw(amount) {
        this.balance = this.balance - amount;
        this.TransactionHistory.push(`you withdrew ${amount}`)
        return (`${this.name}, you have ${this.balance}`);
    };
    getBalance() {
        return (`${this.balance}`);
    };
    getTransactionHistory() {
        return (`${this.TransactionHistory}`)
    }
}

let thisBankAccount = new BankAccount("user", 567);
console.log(thisBankAccount.deposit(67));
console.log(thisBankAccount.withdraw(105));
console.log(thisBankAccount.getBalance());
console.log(thisBankAccount.getTransactionHistory())