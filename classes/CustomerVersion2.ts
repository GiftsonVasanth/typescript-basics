class Customer {
    private _firstName: string; // `_` here is the convention and there is no special meaning
    private lastName: string;

    public get firstName(): string { 
        return this._firstName;
    }

    public set firstName(firstName: string) { // Note we don't give the return type as `void` here.
        this._firstName = firstName;
    }
}

let customer = new Customer();
customer.firstName = "John"; // Calls the setter

console.log(customer.firstName); // Calls the getter, prints "John"