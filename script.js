let products = [
    
    
    { name: "Raspberry Rouge Gumdrop (18K)", price: 15 },
    { name: "Berry Burst (18K)", price: 15 },
    { name: "Tangy Fruit Berries (18K)", price: 15 },
    { name: "Watermelon Ice (18K)", price: 15 },
    { name: "Strawberry Watermelon Ice (18K)", price: 15 },
    { name: "Banana Ice (18K)", price: 15 },
    { name: "Grape Ice (18K)", price: 15 },
    { name: "Cool Mint (18K)", price: 15 },
    { name: "Apple Pear (18K)", price: 15 },
    { name: "Blueberry Kiwi (18K)", price: 15 },
    
    
    { name: "Hubba Bubba Strawberry (16K)", price: 10 },
    { name: "Fizzy Strawberry Strips (16K)", price: 10 },
    { name: "Strawberry Banana (16K)", price: 10 },
    { name: "Cerise (16K)", price: 10 },
    { name: "Fizzy Cherry Cola (16K)", price: 10 },
    { name: "Cherry (16K)", price: 10 },
    { name: "Cherry Watermelon Freeze (16K)", price: 10 },
    { name: "Blueberry Raspberry (16K)", price: 10 },
    { name: "Raspberry Rhubarb (16K)", price: 10 },
    { name: "Green Apple Peach Pear (16K)", price: 10 },
    { name: "Zesty Marmalade Crunch (16K)", price: 10 },
    
    
    { name: "Fizzy Cherry Cola Premium (42K)", price: 20 },
    { name: "Berry Passion Tangy Fizz (42K)", price: 20 },
    { name: "Woodland Bounty (42K)", price: 20 },
    { name: "Tangy Fruit Berries Premium (42K)", price: 20 },
    { name: "Cola Ice (42K)", price: 20 },
    { name: "Grapefruit Lemonade Ice (42K)", price: 20 },
    { name: "Cool Mint Premium (42K)", price: 20 }
    
    
];


let cart = [];
let total = 0;


let area = document.getElementById("products");


products.forEach((p, index) => {
    
    area.innerHTML += `

<div class="card">

<h3>🍬 ${p.name}</h3>

<p>${p.price} €</p>

<button onclick="add(${index})">
Ajouter
</button>

</div>

`;
    
});


function add(i) {
    
    cart.push(products[i]);
    
    total += products[i].price;
    
    update();
    
}



function update() {
    
    let list = document.getElementById("cartList");
    
    list.innerHTML = "";
    
    
    cart.forEach(p => {
        
        list.innerHTML += `<li>${p.name} - ${p.price}€</li>`;
        
    });
    
    
    document.getElementById("total").innerHTML = total;
    
}



function order() {
    
    let message = "Bonjour 18K Rapido 🍬%0A%0A";
    
    cart.forEach(p => {
        
        message += "🍬 " + p.name + " " + p.price + "€%0A";
        
    });
    
    
    message += "%0ATotal : " + total + "€";
    
    
    window.location.href =
        "https://wa.me/33630614865?text=" + message;
    
    
}



function enterSite() {
    
    document.getElementById("ageBox").style.display = "none";
    
}