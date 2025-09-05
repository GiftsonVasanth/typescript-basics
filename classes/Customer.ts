class Customer {

    // defajult access modifier is public
    public firstName: string;
    public lastName: string;

    constructor(first:string, last:string) {
        this.firstName = first;
        this.lastName = last;
    }
}

let customer = new Customer("Jane", "Smith");

console.log(`Customer Name: ${customer.firstName} ${customer.lastName}`); // accessing public properties directly outside the class