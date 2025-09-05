export class Customer {
    constructor(private _firstName: string, private _lastName: string) { // This is similar to the record in java. It defines and assigns the properties.

    }

    public get firstName(): string {
        return this._firstName;
    }

    public get lastName(): string {
        return this._lastName;
    }
}

let customer = new Customer("John", "Doe");
console.log(customer.firstName);
console.log(customer.lastName);