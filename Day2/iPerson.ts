interface IPerson {
    firstName: string;
    lastName: string;
    getFullName(): string;
}

let obj: IPerson = {
    firstName: "John",
    lastName: "Doe",
    getFullName(): string {
        return this.firstName + " " + this.lastName;        
    }
};
console.log(obj.getFullName());