// Data structures in JavaScript

// 1. Arrays
const animals = ['Dog', 'Beever', 'Baboon', 'chimpanzee', 'Bear', 2, true, false];
console.log(animals);

const updatedAnimals = [animals, 'chicken', 'turkey'];
console.log(updatedAnimals);

animals.push('elephant');
console.log(animals);

animals.unshift('lion');
console.log(animals);

animals.pop();// removes last element and returns it
console.log(animals);

animals.shift();// removes first element and returns it
console.log(animals);


//
//coding exercise
//1. Create an array of friends
//2. Remove the first element of the array and assign it bestFriend, 'bestFriend'
const friends = ['Alice', 'Bob', 'Charlie', 'David']; 
console.log(friends);

const bestFriend = friends.shift();
console.log(`${bestFriend} is my best friend.`);

console.log(friends.length)

//getting elements out of an array
console.log(friends[2])
console.log(friends.length)

const courses = ['HISTORY', 'PHILOSOPHY', 'PSYCHOLOGY', 'SOCIOLOGY', 'BIOLOGY', 'COMPUTER SCIENCE', 'ENTOMOLOGY'];
console.log(courses);
bestCourse = courses[4];
console.log(`${bestCourse} is the best course in the world.`);
