var CustomerVersion1 = /** @class */ (function () {
    function CustomerVersion1() {
    }
    // getter
    CustomerVersion1.prototype.getFirstName = function () {
        return this.firstName;
    };
    // setter
    CustomerVersion1.prototype.setFirstName = function (firstName) {
        this.firstName = firstName;
    };
    // getter
    CustomerVersion1.prototype.getLastName = function () {
        return this.lastName;
    };
    // setter
    CustomerVersion1.prototype.setLastName = function (lastName) {
        this.lastName = lastName;
    };
    return CustomerVersion1;
}());
var customer = new CustomerVersion1();
customer.setFirstName("John");
customer.setLastName("Doe");
console.log(customer.getFirstName()); // John
console.log(customer.getLastName()); // Doe
