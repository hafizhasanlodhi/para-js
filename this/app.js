console.log('js is a running');
// paractice for this 

// paractice 1
// const user = {
//     name: 'ali',
//     greet: function () {
//         console.log(this.name);

//     }
// };
// user.greet();

// paractice 2
function test() {
    console.log(this);
    test()
}

// paractice 3
const user = {
    name: 'ali',
    greet: () => {
        console.log(this.name);

    }
};
user.greet();