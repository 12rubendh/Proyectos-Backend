const person = {
    firstName: "Ruben",
    lastName: "Dominguez",
    age: 22,
};

let { firstName, lastName } = person;
console.log(firstName);

let { firstName: fName, lastName: lName, country = "Mexico" } = person;
console.log('Pais: ', country);

let texto = "Esta es una cade na de texto";

let [s1, s2, s3, s4, s5, s6, s7, s8] = texto;
console.log(s6);

const fruits = ["Bananas", "Oranges", "Apples", "Mangos", "Watermelon"];
let [fruit1, fruit2, ...restFruits] = fruits;
console.log(fruit2);

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const [a, b, , , e, ...restNumbers] = numbers;
console.log(restNumbers);

const { PORT: port = 3000, HOST: host = "localhost" } = process.env;
console.log(`Server running at http://${host}:${port}/`);

