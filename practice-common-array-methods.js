let orders = [
    ["Latte", "Tea", "Espresso"],   
    ["Croissant", "Muffin", "Bagel"] 
  ];

  
console.log("Number of drinks:", orders[0].length);
console.log("Number of pastries:", orders[1].length);
  

console.log("First drink:", orders[0][0]);  
console.log("Last pastry:", orders[1][2]);  


console.log("Second drink:", orders[0][1]);  
console.log("First pastry:", orders[1][0]);  


console.log("Third drink:", orders[0][2]);   
console.log("Second pastry:", orders[1][1]); 


let drinkIndex = 1;   
let pastryIndex = 2;  

console.log("Dynamic drink:", orders[0][drinkIndex]); 
console.log("Dynamic pastry:", orders[1][pastryIndex]); 


for (let i = 0; i < orders[0].length; i++) {
    console.log("Drink:", orders[0][i]);
  }
  