class CustomerVersion1 {

    private firstName: string;
    private lastName: string;

    // getter
    public getFirstName() : string {
        return this.firstName;
    }
    // setter
    public setFirstName(firstName: string) : void {
        this.firstName = firstName;
    }

    // getter
    public getLastName() : string {
        return this.lastName;
    }
    // setter
    public setLastName(lastName: string) : void {
        this.lastName = lastName;
    }
}

let customer = new CustomerVersion1();
customer.setFirstName("John");
customer.setLastName("Doe");
console.log(customer.getFirstName()); // John
console.log(customer.getLastName()); // Doe