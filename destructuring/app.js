console.log('js is run');
// paractice for destructuring

const user = {
    name: 'Hasan',
    age: 18,
    address: 'jamshed road'
};
const { name, age } = user
console.log(age);

//

const user2 = {
    name: "Ali",
    address: {
        city: "Lahore",
        zip: 54000
    }
};
let { address: { zip } } = user2
console.log(zip);

//

const colors = ["red", "green", "blue"];

let [, , myFvrtColor] = colors
console.log(myFvrtColor);

//

function showUser({ name, age }) {
  console.log(name, age);
}
showUser({ name: "Ali", age: 22 });
