console.log('js is a run');
// paractice for constructor

// paractice 1
class Mobile {
    constructor(brand, model, price) {
        this.brand = brand;
        this.model = model;
        this.price = price
    }
};

let phone1 = new Mobile('POGOC75', 'S321', 32000);
let phone2 = new Mobile('iphone', '14proMax', 92000);
let phone3 = new Mobile('POGOC75', 'S321', 32000);
let phone4 = new Mobile('iphone', '14proMax', 92000);

console.log(phone1);
console.log(phone2);
console.log(phone3);
console.log(phone4)

