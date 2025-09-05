var Customer = /** @class */ (function () {
    function Customer(first, last) {
        this.firstName = first;
        this.lastName = last;
    }
    return Customer;
}());
var customer = new Customer("Jane", "Smith");
console.log("Customer Name: ".concat(customer.firstName, " ").concat(customer.lastName));
