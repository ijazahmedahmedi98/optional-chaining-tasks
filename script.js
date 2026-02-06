const user = {
 name: "Alex",
 address: {
 city: "Berlin"
 }
};
let name = user?.name
let city = user?.address?.city
let phone = user?.phone ?? 'Not provided'
console.log(`Name : ${name}`);
console.log(`City : ${city}`);
console.log(`Phone : ${phone}`);


const isLoggedIn = true;
let role = isLoggedIn ? 'Welcome back!' : "Please log in";
console.log(role);

let  isAdmin = 'admin'
let adminrole = isAdmin ? "Welcome Admin" : "Welcome User"
console.log(isAdmin);


const product = {
 name: "Notebook",
 price: 0
};
let productPrice = product?.price ?? 'price not available'
console.log(productPrice);

let mypromise = new Promise((resolve , reject) => {
    const hasMoney = true;
    if(hasMoney){
        resolve("Coffee bought ☕")
    }else{
        reject("Not enough money ❌")
    }
})
.then((msg)=> {
    console.log(msg);
    
})
.catch((erro) => {
    console.log(erro);
    
})
