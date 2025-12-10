const cart = [
  {
    title: "Samsung Galaxy s24",
    price: 599.6,
    amount: 1,
  },
  {
    title: "Google Pixal",
    price: 499.6,
    amount: 2,
  },
  {
    title: "Xaiomi Redmi Note 2",
    price: 699.99,
    amount: 4,
  },
  {
    title: "Moto G64",
    price: 399.99,
    amount: 3,
  },
];

// let total = cart.reduce((total, cartItem)=>{

//     return total;
// },{})

// console.log(total);

// here, we are return an empty object as my initial value is {}

// if we want to return an object with two properties we write it as below where we returned object with two specific properties i.e., totalItems, cartTotal

let total = cart.reduce(
  (total, cartItem) => {
    // console.log(cartItem);
    // in the above console.log(cartItem) will represent every objects in the array 'cart'

    // now in the above cart, i want to have the price and amount property, for that we use object destructuring

    const { amount, price } = cartItem;

    // now we have totalItems = 0, but in each iteration, i'd want to add that amount to that totalItems, for that we write it as
    total.totalItems += amount;

    // now we want to do the same with cartTotal
    total.cartTotal += amount * price;

    return total;
  },
  {
    totalItems: 0,
    cartTotal: 0,
      }
);

console.log(total);

//  in the above case we are returning an object,{ totalItems: 0, cartTotal: 0, } , why dont we destructure it at the beginning

let { totalItems, cartTotal } = cart.reduce(
  (total, cartItem) => {
    const { amount, price } = cartItem;

    total.totalItems += amount;
    total.cartTotal += amount * price;

    return total;
  },
  {
    totalItems: 0,
    cartTotal: 0,
  }
);

// in the below cartTotal = 5598.7300000000005 , so , to stop using such funky numbers on our code we write as cartTotal = cartTotal.toFixed(2), that will return a string, and we wnat it to be a number for that we write it as 

cartTotal = parseFloat(cartTotal.toFixed(2))

console.log(totalItems, cartTotal);




const inventory = [
  { id: 1, name: "Laptop", price: 75999, quantity: 1, category: "electronics" },
  { id: 2, name: "Smartphone", price: 39999, quantity: 2, category: "electronics" },
  { id: 3, name: "Office Chair", price: 8499, quantity: 1, category: "furniture" },
  { id: 4, name: "Water Bottle", price: 499, quantity: 4, category: "home" },
  { id: 5, name: "Bluetooth Speaker", price: 2999, quantity: 3, category: "electronics" },
  { id: 6, name: "Desk Lamp", price: 1599, quantity: 2, category: "home" },
  { id: 7, name: "Running Shoes", price: 4999, quantity: 1, category: "fashion" },
  { id: 8, name: "Backpack", price: 2499, quantity: 2, category: "fashion" },
];
