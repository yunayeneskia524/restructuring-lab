// Array Destructuring

const numbers = [10,20,30,40];

const [first, second, , fourth] = numbers;

console.log(first);   //10
console.log(second);  //20
console.log(fourth);  //40



// Object Destructuring

const student = {
 name: "Yuna",
 major: "Informatika",
 semester: 6
};

const { name, major } = student;

console.log(name);
console.log(major);


//  Advanced Destructuring

// Nested Destructuring
const user = {
 profile: {
   city: "Medan",
   country: "Indonesia"
 }
};

const {
 profile: { city, country }
} = user;

console.log(city);


// Default Value
const { age = 21 } = student;

console.log(age);


// Rename Variable
const { name: studentName } = student;

console.log(studentName);


// Destructuring in Function

function showStudent({name, major}) {

 console.log(`Nama: ${name}`);
 console.log(`Jurusan: ${major}`);

}

showStudent(student);