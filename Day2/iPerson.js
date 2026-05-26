"use strict";
let obj = {
    firstName: "John",
    lastName: "Doe",
    getFullName() {
        return this.firstName + " " + this.lastName;
    }
};
console.log(obj.getFullName());
