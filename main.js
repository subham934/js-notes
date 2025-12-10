//video-1). MAP Method==============================================

// const people = [
//   {
//     name: "bob",
//     age: 20,
//     position: "developer",
//   },
//   {
//     name: "anna",
//     age: 25,
//     position: "designer",
//   },
//   {
//     name: "susy",
//     age: 30,
//     position: "the boss",
//   },
//   {
//     name: "john",
//     age: 26,
//     position: "intern",
//   },
// ];

// returns a new array
// does not changes the size of original array(unlike filter)
// uses values from original array when making a new one

// const ages = people.map((person)=> {
//   return person.age * 2;
// });

// console.log(ages);

// =====================================

// const age = people.map((person)=> person.age * 4 )
// console.log(age);

//optionA
//  const getAges = (person) => person.age * 2;

// optionB
//  function getAges(person){
//   return person.age * 2;
// }

// const ages = people.map(getAges);

// console.log(ages);

// const personName = people.map((person) =>{
//   return person.name + " Grayson";
// })
// console.log(personName);

// ======================================

// const newPeople = people.map((item)=>{
//   return{
//     firstName: item.name.toUpperCase(),
//     oldAge: item.age + 20 ,

//   }
// }
// )

// console.log(newPeople);

// ========================

// const personName = people.map(myName);
// function myName(person){
//   return person.name;
// }
// console.log(personName);

// ========================

// const personsName = people.map((myName)=>{
//   return myName.name;
// })

// console.log(personsName);

// ========================

// we can set up a function and get reference of the function

// const getAges = (person) => person.age * 2;
// const ages = people.map(getAges)
// console.log(ages);

// ========================

// const getJobs = (person) => person.position.toUpperCase().split();
// const jobs = people.map(getJobs);
// console.log(jobs);

// the above is array inside an array

// const newPeople = people.map((item)=>{
//     return{
//         firstName: item.name.toUpperCase(),
//         oldAge: item.age + 2,

//     }
// })

// console.log(newPeople);

// ===============================

// Now we will see how we wrap our name in HTML, we have a div with id as result

// const names = people.map((person)=>
//     `<h1>${person.name.toUpperCase()}</h1>`
// )
// const result = document.querySelector('#result');

// result.innerHTML = names.join('');

// const myPosition = people.map((item)=>{
//   return `<p>${item.position.toLocaleUpperCase()}</p>`;
// })

// const positonField = document.getElementById("position");
// positonField.innerHTML = myPosition.join("")

// video-2). Unique Values=========================

// const menu = [
//     {
//         name: 'pancakes',
//         category: 'breakfast',
//     },
//     {
//         name: 'burger',
//         category: 'lunch',
//     },
//     {
//         name: 'stake',
//         category: 'dinner',
//     },
//     {
//         name: 'bacon',
//         category: 'breakfast',
//     },
//     {
//         name: 'eggs',
//         category: 'breakfast',
//     },
//     {
//         name: 'pasta',
//         category: 'dinner',
//     },
// ]

// here in the above menu, we have an object and we need to find out unique categories, and display then as buttons

// map = get all instances
// new Set = narrow down
// ['all', ...] - turn it back to array

// const categories = menu.map((item)=> item.category);

// console.log(categories);

// ['breakfast', 'lunch', 'dinner', 'breakfast', 'breakfast', 'dinner']

// here above the console we get all the categories but we need the unique categories, for that we need to use set

// const categories = new Set( menu.map((item)=> item.category));

// console.log(categories);

// now we will get unique values as object, so we need to turn this to array, for that we do the below process

// const categories = [...new Set( menu.map((item)=> item.category))] ;
// console.log(categories);

// in the above code we have unique category in an array, now we will add 'all' within the set of array , for that we do the below process

// const categories = ['all',...new Set( menu.map((item)=> item.category))] ;

// console.log(categories);

// now we will iterate over the array and return the unique button

// const categories = ['all',...new Set( menu.map((item)=> item.category))] ;

// const result = document.querySelector('.result');

// result.innerHTML = categories.map(category => {
//     return `<button'>${category}</button>`
// }).join('')

// video-3). Dynamic Object Keys============================================
// // dot notation
// const person = {
//     name : "john",
// }

// console.log(person.name);
// person.age = 25;
// console.log(person);

// // square bracket notation

// const items = {
//     'featured-item': ['item1', 'item2']
// }
// console.log(items['featured-item']);

// const person = {
//   name : "John",
//   'featured-list': 25,
//   'featured-item': ['itemOne', 'itemTwo'],
//   'harsh duggal': "Dhruv",
// }

// console.log(person);
// console.log(person.name);
// person.age = 11
// console.log(person);
// console.log(person.age);
// console.log(person['featured-item']);
// console.log(person['featured-list']);
// console.log(person['harsh duggal']);
// console.log(person['name']);

// const person = {
//   name : "Ranbir",
//   surname : "Kapoor",
//   "wife name" : "Alia Bhatt Kapoor",
//   'father\'s name ' : "Rishi Kapoor",
//   'mother-name' : 'Neetu Kapoor',
//   'age': 40
// }

// console.log(person.age);
// console.log(person["mother-name"]);
// console.log(person["father's name "]);
// console.log(person["wife name"]);
// console.log(person.name);
// console.log(person['surname']);

// // we cant access the value using items.featured-item

// console.log(items['featured-item']);

// // we can access the value of person object using the above format
// console.log(person['name']);

// // now we will se how we can set up keys dynamically using [] notation

// const right = "dimag";

// const bheja = {
//   [right]: 'GObar',
// }

// // we see that whatever is the value of variable , is now a key-name , provided the initail key-name and the name of the variable is same

// console.log(bheja.dimag);
// console.log(bheja["dimag"]);

// =============================

// let right = "dimag";
// right = 'hello'
// // we can change the value of the variable and now the new value of that varible will be the key-name of the object
// let keyName = 'computer'
// const bheja = {
//   [right]: 'Gobar',
// }
// bheja[keyName] = 'apple'
// console.log(bheja);

// console.log(bheja.hello);
// console.log(bheja["hello"]);

// const trump = 'Trump';

// const president = {
//   [trump] : "Donald trump",
// }

// console.log(president.Trump);
// console.log(president.trump); // this is undefined
// console.log(president['Trump']);

// let pm = 'modi';

// const primeMinister = {
//   [pm] : 'Narendra Modi',
// }

// console.log(primeMinister["modi"]);
// console.log(primeMinister.modi);

// let prez = 'trump';

// let thePresident = {
//   [prez] : 'Donald Trump',
// }

// console.log(thePresident["trump"]);
// console.log(thePresident.trump);

// let appState = 'loading';

// const app ={
// [appState]:true
// }

// console.log(app);
// console.log(app.loading);

// let dj = "Disk Jockey";

// let vikram = {
//   'Real name': "Vikram Massi",
//   "Fake name" : "raja",
//   [dj] : "kartik",
// }

// console.log(vikram["Disk Jockey"]);

// console.log(vikram);
// console.log(vikram["Real name"]);

// let id = "Mac 101";

// let veer = {
//   "Real-Name": 'Veer Pratap Sena',
//   'Fake name': 'raja',
//   [id] : 102,
// }

// console.log(veer);
// console.log(veer['Real-Name']);
// console.log(veer['Fake name']);
// console.log(veer['Mac 101']);

// in the above case we see that the key:value for app is loading: true, as whatever the value of my variable appState is going to be the name of the key, now let us change the value of the variable , we will see the key name changed

// let appState = 'loading';
// appState = 'error'
// const app ={
//     [appState]:true
// }

// console.log(app);
// console.log(app.error);

// let appState  = "loading";
// appState = "error";

// const app = {
//   name : "Mickel",
//   [appState] : true,
// }

// console.log(app);
// console.log(app.name);
// console.log(app["error"]);

// Now we will create a new keyName

// let appState = 'loading';
// appState = 'error'
// const keyName = 'computer'
// const app ={
//     [appState]:true
// }
// app[keyName] = 'apple'
// console.log(app);

// let appState = 'loading'
// appState = "loaded";
// const keyName = 'Computer';
// const app = {
//   name : "Vikram",
//   [appState] : true,
// }
// console.log(app);
// console.log(app.loaded);
// console.log(app["loaded"]);
// app[keyName] = "MSI HX-18";
// console.log(app);
// console.log(app["Computer"]);
// console.log(app.Computer);

// let key = "Mac 101"
// const PC = {
//   [key] : 'value',
// }
// const productName = "Apple";
// PC[productName] = "iPhone 16 Pro Max";

// console.log(PC);
// console.log(PC.Apple);

// now we will dynamically update the object keys

// const state = {
//     loading: true,
//     name: '',
//     job: '',
// }

// function updateState(key, value){
//     state[key] = value
// }
// updateState('name', 'john');
// updateState('job', 'producer');
// updateState('loading', false);

/*adding new key name*/
// updateState('product', "apple")
// console.log(state);

// const state = {
//   loading : true,
//   name: '',
//   age: '',
// }

// function updateState(key, value){
//   return  state[key] = value;
// }

// updateState("name", "Subramanyam");
// console.log(state);

// updateState("age", 23);
// console.log(state);

// updateState("number", 23456789);
// console.log(state);

// updateState("id", "101AE34");
// console.log(state);

// updateState('products', ['item1', 'item2']);
// console.log(state);

// we can also create a new key:value as below

// const state = {
//     loading: true,
//     name: '',
//     job: '',
// }

// function updateState(key, value){
//     state[key] = value
// }

// updateState('name', 'john');
// updateState('job', 'producer');
// updateState('loading', false);
// updateState('products', ['orange', 'banana']);

// console.log(state);

// console.log(state['products']);
// console.log(state.products);
// updateState('name', 'peter');
// console.log(state);

// video-4). Filter and Find=============================================================

// Filter = returns a new array, can manipulate the size of new array (unlike map), returns based on condition

// Find: return single instance , return first match, if no match - undefined

// const people = [
//     {name: 'bob', age:20, position:'developer'},
//     {name: 'peter', age:25, position:'designer'},
//     {name: 'susy', age:30, position:'the boss'},
//     {name: 'anna', age:35, position:'intern'},
// ]

// const fruits = ['orange', 'pear', 'lemon'];

// // // // filter

// const youngPeople = people.filter((person)=>{
//     // console.log(person);

//     if(person.age < 30){
//         return person.name;
//     }

//     // return person.age < 30
// })

// console.log(youngPeople);

// const developers = people.filter((person)=> person.position === 'developer')

// console.log(developers);

// over the console we see that the respose to the previous console.log was
//  [{…}]    0: {name: 'bob', age: 20, position: 'developer'}length: 1[[Prototype]]: Array(0)
// so basically in filter we find that the response is an array of object and so, to return the name of the developer we write as below

// console.log(developers[0].name);

/* Using .filter()
const developers = people.filter((person) => person.position === 'developer');


✅ .filter() loops through the array
✅ For each element, it runs the callback (person) => person.position === 'developer'
✅ If the condition is true, it keeps that object in the new array.

So in this case:

Only Bob matches, because his position is "developer"
 

// Result:

developers = [
  { name: 'bob', age: 20, position: 'developer' }
];

*/

// // no match
// const seniorDevs = people.filter(person => person.position === 'senior dev')
// console.log(seniorDevs);

// // find
// const peter = people.find(person => person.name === 'peter');

// console.log(peter);
// console.log(peter.position);

// const fruit = fruits.find((fruit)=>fruit === 'lemon')
// console.log(fruit);

// If you just want the first match, instead of .filter(), you can use .find():

// const developer = people.find((person) => person.position === 'developer');
// console.log(developer.name); // "bob"

// // no match

// const oldPerson = people.find(person => person.age > 35);
// console.log(oldPerson);

// // multiple matches - first match

// const randomPerson = people.find(person => person.age < 35);
// console.log(randomPerson);

// const anna= people.filter((person) =>person.name === 'anna');
// console.log(anna);

// console.log(anna[0].position);

// .filter()
// Always returns an array (✅ even if empty or has 1+ items)
// When you want all matches
// [ {name: 'bob'}, {name: 'anna'} ]

// .find()
// Returns a single object (❌ or undefined if no match)
// When you want just the first match
// {name: 'bob'}

// ======================================
// video-5). Reduce
// ======================================

// reduce
// .reduce() takes an array and “reduces” it down to a single value —
// that value can be a number, string, array, object, anything you want!

// It’s like a machine that combines all elements into one final result.
//reduces to a single value - number, array, object

// Basic syntax
// array.reduce((accumulator, currentValue) => {
//   // combine them somehow
//   return something;
// }, initialValue);

// accumulator =	The running total or memory (stores result so far)
// currentValue	= The current item being processed
// initialValue	= What you start with (optional, but very important)

//1st parameter ('acc') = total of all calculations
// 2nd parameter ('curr') = current iteration/value

// const stuff = [
//     {name: 'bob', age:20, position:'developer', salary: 100},
//     {name: 'peter', age:25, position:'designer', salary: 300},
//     {name: 'susy', age:30, position:'the boss', salary: 400},
//     {name: 'anna', age:35, position:'intern', salary: 10},
// ]

// // whats really, really, really, really important is to return total

// const dailyTotal = stuff.reduce((total,  person)=>{

//     // console.log(total);
//     // console.log(person.salary);

//     return total += person.salary;

// },0);
// // here 0 is initial value

// console.log(dailyTotal);

// ==================================

// When you use .reduce(), JavaScript:

// Loops through your array (stuff)

// Runs your callback function once for each element

// Uses the value you return from that callback as the accumulator (total) for the next loop

// ====================================

// .reduce() depends on the value you return to carry forward.

// Each iteration:

//1.  Takes what you return
//2.  Passes it as total (the accumulator) to the next iteration

//3. If you don’t return anything, the accumulator becomes undefined in the next round.

// 4. .reduce() expects your callback function to return a new value every time.That returned value becomes the new accumulator for the next round.

// =================================

// Example-1
// const numbers = [10, 20, 30, 40];

// const sum = numbers.reduce((acc, num) => acc + num, 0);

// console.log(sum); // 100

// Example-2 Find the oldest person
// const people = [
//   { name: 'bob', age: 20 },
//   { name: 'peter', age: 25 },
//   { name: 'susy', age: 30 },
//   { name: 'anna', age: 35 },
// ];

// const oldest = people.reduce((old, person) => {
//   return (person.age > old.age) ? person : old;
// });

// console.log(oldest);
// { name: 'anna', age: 35 }

// ======================================
//video-6). Reduce - objects
// ======================================

// const cart = [
//     {
//         title: 'Samsung Galaxy s24',
//         price: 599.60,
//         amount: 1,
//     },
//     {
//         title: 'Google Pixal',
//         price: 499.60,
//         amount: 2,
//     },
//     {
//         title: 'Xaiomi Redmi Note 2',
//         price: 699.99,
//         amount: 4,
//     },
//     {
//         title: 'Moto G64',
//         price: 399.99,
//         amount: 3,
//     },
// ]

// ===================================

// let total = cart.reduce((total, cartItem)=>{
//     // console.log(cartItem);
//     const {amount, price} = cartItem;
//   //  console.log(amount);
//   //  console.log(price);

//     // count items
//     total.totalItems += amount;
//     // count sum
//     total.cartTotal += amount * price;

//     return total;
// },{
//     totalItems : 0,
//     cartTotal : 0,
// })

// total.cartTotal = Number(total.cartTotal.toFixed(2));

// console.log(total);

// ===================================

// let finalCartData = cart.reduce((acc, item) => {
//     // console.log(acc);

//     acc.totalItems += item.amount;
//     acc.cartTotal += item.amount * item.price;
//     return acc;
// }, {
//     totalItems: 0,
//     cartTotal: 0,
// });

// finalCartData.cartTotal = Number(finalCartData.cartTotal.toFixed(2));

// console.log(finalCartData);

// ===================================

// let {totalItems, cartTotal } = cart.reduce(
//     (total, cartItem) =>{

//         const {amount, price} = cartItem
//         // count items
//         total.totalItems += amount;

//         total.cartTotal += amount * price;

//         return total;
//     },{
//         totalItems: 0,
//         cartTotal: 0,

//     }
// )

// cartTotal = parseFloat(cartTotal.toFixed(2))

// console.log(totalItems, cartTotal);

// ===================================

// const url = "https://api.github.com/users/john-smilga/repos?per_page=100";

// const fetchRepos = async () => {
//   const response = await fetch(url);
//   const data = await response.json();
//   const newData = data.reduce((total, repo) => {
//     const { language } = repo;

//     // if (language) {
//     //   if (total[language]) {
//     //     total[language] = total[language] + 1;
//     //   } else {
//     //     total[language] = 1;
//     //   }
//     // }

//     if (language) {
//       total[language] = total[language] + 1 || 1;
//     }
//     return total;
//   }, {});
//   console.log(newData);
// };

// fetchRepos();

// ===================================
// video-7). Destructuring (Array)
// ===================================

// faster/easier way to access/unpack variables from arrays, objects

// const fruits = ['orange', 'banana', 'lemon']
// const friends = ['joey', 'ross', 'chendler', 'monika', 'phoebe', 'rechal']

//  const fruit1 = fruits[0]
//  const fruit2 = fruits[1]
//  const fruit3 = fruits[2]

//  console.log(fruit1, fruit2, fruit3);

// const [joey, ross, chendler, monika] = friends;

// console.log(friends);
// console.log(joey, ross, chendler, monika);
// console.log(phoebe);

// const [enemy, ross , , monika, , rechal] = friends;
// console.log(enemy, ross, monika, rechal);

// const [enemy, ross , , monika, , rechal, susan] = friends;
// console.log(enemy, ross, monika, rechal, susan);
// we will successfully access all the values excent susan as susan is not defined in the original array

// let first = 'bob';
// let second = 'john';

// let temp  = second;
// second = first;
// first = temp;

// console.log(first, second)
//  we can do the above step with array destructing

// [first, second] = [second, first]

// console.log(first);
// console.log(second);

// ===================================
// video.8) Destructuring (object)
// ===================================

// faster/easier way to access/unpack variables from arrays , objects (later videos);

// const bob = {
//     first: 'bob',
//     last: 'sanders',
//     city: 'chicago',
//     siblings:{
//         sister: 'jane',
//     },
// };

// const firstName = bob.first;
// const lastName = bob.last;
// const sister  = bob.siblings.sister;

// console.log(firstName, lastName, sister);

// const {first, last, city,} = bob;

// console.log(first, last, city);

// if we put up any property that is not available on the object it will go undefined as below

// const {first, last, city, zip} = bob;

// console.log(first, last, city, zip);

// unlike array, the order for  destructuring object doesn't matter as below.

// const { last, first, city} = bob;

// console.log(first, last, city);

// now lets say we dont like the property "last" and would want it to be "lastName", for that we need access the same property that is in the object but we can give it an alias, for that we  to do the below process

// const { last:lastName, first, city} = bob;

// console.log(first, lastName, city);

// now what if one of the property is an object for that we do the below process

// const { last:lastName, first, city, zip,  siblings:{sister}} = bob;

// console.log(first, lastName, city,zip, sister);

// we can also put an alias for the above object

// const { last:lastName, first, city, zip,  siblings:{sister:favoriteSibling}} = bob;

// console.log(first, lastName, city,zip, favoriteSibling);

// now we will see hwo to pass an object into a function, and it is mostly used in react , as in react function are components and the way we pass the props is to set it on the components and then in order  to access them we need to access the props object where we are setting up the component.

// function printPerson(person){
//     console.log(person.first);
// }

// printPerson(bob);

// now we will do object destructuring and for that we can do it in two different weays

// No.1 //destructuring in function body

// function printPerson(person){
//     const {first, last, siblings:{sister}} = person;
//     console.log(first, last, sister);
// }

// printPerson(bob);

// No.2 // destructuring all the parameters in property

// function printPerson({first, last, city, siblings:{sister}}){
//     console.log(first, last, city, sister);

// }

// printPerson(bob);

// ================================
// video-9). Rest Operator
// ================================

// Rest operator...
//gathers/collects items - Collects multiple elements into one array/object
//used case - destructuring, functions,
// placement important, careful with the same name
// rest when declare function, spread when invoke the function.

//array
// const fruits = ['apple', 'orange', 'lemon', 'banana','pear'];
// const [first, second, ...restOfTheFruits] = fruits;
// console.log(first);
// console.log(second);
// console.log(restOfTheFruits);

// const specificFruit = restOfTheFruits.find((fruit) => fruit === 'lemon');

// console.log(specificFruit);

// object

// const person = {
//     name: 'john',
//     lastName : 'smith',
//     job: 'developer',
// }

// const {name, ...rest} = person;
// console.log(name , rest);
// const {job, ...rest} = person;
// console.log(job , rest);

// const {...rest, job} = person; // this doesn't work

// function

// we use rest when we declare the function
// we use spread when we invoke the function

// const getAverage = (name, ...score)=>{
//     console.log(name);
//     console.log(score);
//     const average = score.reduce((total, item) =>{
//         return total += item
//     },0) / score.length;
//     console.log(average);

// }

// getAverage(person.name , 89, 76, 81, 100)

// this is an example of spread operator
// const testScores = [23, 45, 67, 89];
// getAverage(person.name, ...testScores)

// Spread Operator=================================================================

// allows and iterable to speread/expand individually inside receiver
// split into single items and COPY them'

// const udemy = 'udemy';
// const letters = [...udemy];
// console.log(letters);

// const boys = ['john', 'peter', 'bob'];
// const girls = ['susan', 'anna'];

// const bestfriend = 'arnold';

// i want to create a new array and that should have the value for boys , girls and bestfriend

// const friends = [boys , girls, bestfriend];
// console.log(friends);
// here in the above case, we will see nested array and i want just a simple array for that we need to use spread operator

// const friends = [...boys , ...girls, bestfriend];
// console.log(friends);

// we can also change to position of 'bestfriend' here, there is no need to keep it on a specific position

// const friends = [...boys , bestfriend, ...girls];
// console.log(friends);

//reference
// const friends = [...boys , bestfriend, ...girls];

// if i would create a new array by the name 'newFriends' and set a reference to friends array and then change newFriends , it makes changes on friends also as below

// const newFriends = friends;
// newFriends[0] = 'nancy';
// console.log(friends);
// console.log(newFriends);

// here 'nancy' was applied to first elements of both the arrays , newFriends and friends and we only wanted to make change in the newFriends array for that we do the below steps

//copy
// const newFriends = [...friends];
// newFriends[0] = 'nancy';
// console.log(friends);
// console.log(newFriends);

// with the above change, when we make change in newFriends the old friends dont change

//ES2018 - ES8 Objects

// const person = {
//     name: 'john',
//     job: 'developer',
// }

// let newPerson = {...person};
// newPerson.name = "Rana"

// console.log(person);
// console.log(newPerson);

// //  to add properties in the newPerson we do the below steps

// newPerson = {...person, city: 'bangalore', name: 'peter parker'};
// console.log(newPerson);

// =======================================
//video-11). Array.from
// =======================================

// Array.from = NOT ON PROTOTYPE

// from - returns Array Object from an object with a length property or an iterable object
// from - turns array - like/ish into array - string, nodeList, Set

// 🧠 Definition (in plain words)
// Array.from() creates a new real array
// from something that can be looped — like a string, a Set, or even a fake array.

// const udemy = 'udemy'

// console.log(Array.from(udemy));
// console.log([...udemy]);

// const word = "HELLO";
// const letters = Array.from(word);

// console.log(letters); // output: ["H", "E", "L", "L", "O"]

// ✅ Each letter of the string became an array item.

// Example 2 — Set → Array

// A Set is like a bag of unique values (no duplicates).
// But it’s not an array.

// Let’s turn it into one 👇

// const mySet = new Set([1, 2, 3, 3, 4]);
// const arr = Array.from(mySet);

// console.log(arr);

// 🧩 Output:[1, 2, 3, 4] || ✅ Now you can use array functions on it like .map() or .reduce().

// 🧩 Syntax
// Array.from(arrayLike, mapFunction)

// arrayLike → something you can loop through (like a string, Set, Map, or an object with length and numeric keys)

// mapFunction → (optional) a function to modify each element while creating the array (similar to .map())

// 🧩 Example 3 — Fake Array (Array-like Object)
// const fakeArray = { 0: "A", 1: "B", 2: "C", length: 3 };
// const realArray = Array.from(fakeArray);
// console.log(realArray); //["A", "B", "C"]

//==============================

// const text = document.querySelectorAll('.text');

// const newText = Array.from(text).find((item) => item.textContent === 'person');

// console.log(newText);

// newText.innerHTML = 'Hello Jack Sparrow'

// ================================

// const items = Array.from({length: 120}, (_, index)=> {

//     return index;
// });

// const itemsPerPage = 11;

// const pages = Math.ceil(items.length / itemsPerPage);

// const newItems = Array.from({length: pages}, (_,index)=>{
//     const start = index * itemsPerPage;

//     const tempItems = items.slice(start, start + itemsPerPage);
//     return tempItems;
// })

// console.log(newItems);

// Optional Chaining=============================================================

// const people = [
//     {
//         name: 'bob',
//         location: {
//             street: '123 main street',
//             timezone: {offset: '+7:00'}
//         }
//     },
//     {
//         name: 'peter',
//         location: {
//             street: '123 Pine street',
//         }
//     },
//     {
//         name: 'susan',
//         location: {
//             street: '123 Apple street',
//             timezone: {offset: '+9:00'}
//         }
//     }
// ]

// here we have a nested object and not all of the ojected have the same nested property, like the second one have a location but not a timezone, so what we do when we itterate over the list and we want to access the offset , cause if we wnat to access the offset on the second object we are going to get an error and so for this reason , optional chaining comes in handy.

// people.forEach((person) =>{
// console.log(person.name);
// console.log(person.location);
// console.log(person.location.timezone);  // it gives undefined for second object
// console.log(person.location.timezone.offset);  // it gives error for second object and the code dont run

// });

// previously we used && operator and for && operator we see that if the first value is true then its gonna check what is the value of the second one and if the first value is false the second one is not executed as example below

// console.log(true && 'hello world');
// console.log(false && 'hello jack');

// people.forEach((person)=>{
// console.log(person.location && person.location.timezone &&  person.location.timezone.offset );
// with the above example we can access the first value and the third value cause both of them has value in timezone and for the second one , we have undefined but atleast the application doesn't break.
// so finally we see that optional chaining just provide us with better syntex

// console.log(person?.location?.timezone?.offset);
// the above is just another way of writing option chaining, now if we dont want 'undefined' but some other string , we can write it as below

//     console.log(person?.location?.timezone?.offset || 'hello');
//     console.log(person.location && person.location.timezone &&  person.location.timezone.offset || 'world');

// })

// Callback Functions ================================================================================

// function makeUpperCase(value){
//     console.log(value.toUpperCase());

// }

// makeUpperCase('peter')

// callback function is a function that we pass as an arguement and execute later

// function makeUpperCase(value){
//     console.log(value.toUpperCase());
// }

// function reverseString(value){
//     console.log(value.split('').reverse().join(''));
// }

// function handleName(name, cb){
//     const fullName = `${name} smith`;
//     cb(fullName);
// }

// handleName('peter' , makeUpperCase)
// handleName('manual', reverseString)

// handleName('susan', function(value){
//     console.log(value)
// })

// ================================

// const btn = document.querySelector('.btn');

// btn.addEventListener('click', function(){
//     console.log('hello world');

// })

// ===============================

// function toupper(value){
//     console.log(value.toUpperCase());

// }

// // toupper("jamie lanninster")

// function handleName(name, callback){
//     const fullName = `${name} stark`;
//     callback(fullName)
// }

// handleName('Eddard', toupper)

// ============================

// function toupper(name, callback) {
//   const fullName = `${name} stark`;
//   callback(fullName);
// }

// toupper("arya", (value) => console.log(value.toUpperCase().split(''). reverse().join('')));

// Callback Hell==========================================================================

// after 1s first red;
// after 3s second blue;
// after 2s third green;
// IN SEQUENCE

// const first = document.querySelector(".first");
// const second = document.querySelector(".second");
// const third = document.querySelector(".third");

// const btn = document.querySelector(".btn");

// btn.addEventListener("click", () => {
//   setTimeout(() => {
//     first.style.color = "red";
//   }, 1000);

//   setTimeout(() => {
//     second.style.color = "blue";
//   }, 3000);
//   setTimeout(() => {
//     third.style.color = "green";
//   }, 2000);
// });

// in the above case secnario , the color of the first heading changes to red then third to green followed by second to blue but that doesn't happen in sequence, for that the 1st in 1s then 2nd in 4th second and 3rd in 6th second , to do so we follow the below steps

// btn.addEventListener("click", () => {
//   setTimeout(() => {
//     first.style.color = "red";
//     setTimeout(() => {
//       second.style.color = "blue";
//       setTimeout(() => {
//         third.style.color = "green";
//       }, 2000);
//     }, 3000);
//   }, 1000);
// });

// the problem with the above code is it seems like a callback hell where we have pyramid like structure and to avoid it, we use promises.

// PROMISES======================================

//  async/await
//  consume/use promises
//  three states of promise - pending, Rejected, fulfilled
// in js , promises are mostly used in http request

// const promise = new Promise((resolve, reject) => {
//   resolve("Hello World");
//   // reject("There was an error")
// });

// console.log(promise);

// promise.then((value) => console.log(value)).catch((e) => console.log(e));

// ===================================

// const promise = new Promise((resolve, reject) => {
//   resolve([1, 2, 3]);
//   reject("error");
// });

// promise.then((value) => console.log(value)).catch((e) => console.log(e));

// ===================================

// const value = 2;

// const promise1 = new Promise((resolve, reject)=>{
//     const random = Math.floor(Math.random() * 3);
//     console.log(random);

//     if(random === value){
//         resolve('You guessed correctly')
//     }else{
//         reject('wrong number')
//     }
// })

// console.log(promise1);

// promise1.then((value) => console.log(value)).catch((e) => console.log(e));

// ===================================

// now just like previous example we will transform the color of the heading
// .first = after 1s first red
// .second = after 3s second blue; 4s
// .third = after 2s third green 6s
// insequence

// const btn = document.querySelector(".btn");

// function addColor(time, selector, color) {
//   const element = document.querySelector(selector);
//   return new Promise((resolve, reject) => {
//     if (element) {
//       setTimeout(() => {
//         element.style.color = color;
//         resolve();
//       }, time);
//     } else {
//       reject(`There is no such element : "${selector}"`);
//     }
//   });
// }

// btn.addEventListener("click", () => {
//   addColor(1000, ".first", "red")
//     .then(() => addColor(3000, ".second", "skyblue"))
//     .then(() => addColor(2000, ".third", "green"))
//     .catch((err) => console.log(err));
// });

// Async / Await ======================================================
// async / await
// async must be present , always returns a promise
// await waits till promise is settled
// error handling = try/catch block

// async / await allows us to write asynchronous code in a synchronous fashion instead of endlessly nesting callbacks

// General info,

// const example = async () => {
//   return "Hello there";
// };

// console.log(example());

// here we saw that when we console.log(example()) it return a promise and it is fulfilled

// const example = async () => {
//   return "Hello there";
// };

// async function someFunc(){
//     const result = await example();
//     console.log(result);
//     console.log('hello world');
// }

// someFunc(); // here over the console we see 'hello there'

// const users = [
//   { id: 1, name: "john" },
//   { id: 2, name: "susan" },
//   { id: 3, name: "anna" },
// ];

// const articles = [
//   { userId: 1, articles: ["one", "two", "three"] },
//   { userId: 2, articles: ["four", "five"] },
//   { userId: 3, articles: ["six", "seven", "eight"] },
// ];

// function getUsers(name) {
//   return new Promise((resolve, reject) => {
//     const user = users.find((user) => user.name === name);

//     if (user) {
//       return resolve(user);
//     } else {
//       reject(`No such user with name : ${name}`);
//     }
//   });
// }

// // console.log(getUsers('susan'));

// function getArticles(userId) {
//   return new Promise((resolve, reject) => {
//     const userArticles = articles.find((user) => user.userId === userId);

//     if (userArticles) {
//       return resolve(userArticles.articles);
//     } else {
//       reject(`Wrong ID`);
//     }
//   });
// }

// JS ============= Async / await

// async / await allows us to use async code in synchronous fashion, istead of endlessly nesting callbacks

// await will always wait till the promise is sattled , we can only use await if we only has async infront of the function

// async function always return a promise as below

//

// const example = async () =>{
//   return "Hello there";
// }

// console.log(example());

// const example = async () =>{
//   return "Hello there";
// }

// async function someFunc(){
//    await example();

// }

// someFunc()
