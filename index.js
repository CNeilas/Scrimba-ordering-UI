import { menuArray as menuData } from './data.js';

let orderItems = [];
let totalPrice = 0;

const bodyHtml = document.getElementById("body");

bodyHtml.innerHTML = `
<div id="container">
    <div id="header">
        <div>
            <p id="header-big">Jimmy's Diner</p>
            <p id="header-small">The best burgers and pizzas in town.</p>
        </div>
    </div>
</div>
`;

const menuHtml = menuData.map(item => {
    const { name, ingredients, id, price, emoji } = item;

    return `
        <div class="item">
            <div class="first-half">
                <p class="emoji">${emoji}</p>
                <div class="item-info">
                    <h3 class="item-name">${name}</h3>
                    <p class="item-ingredients">${ingredients}</p>
                    <p class="item-price">$${price}</p>
                </div>
            </div>
            <button class="add-item" data-id="${id}">+</button>
        </div>
    `;
}).join("");

bodyHtml.insertAdjacentHTML("beforeend", menuHtml);

function renderOrder() {
    let cartHeader = document.getElementById("cart-header");

    if (!cartHeader && orderItems.length > 0) {
        bodyHtml.insertAdjacentHTML("beforeend", `
            <h3 id="cart-header">Your order</h3>
            <div class="order-info">
                <div id="titles"></div>
                <div id="prices"></div>
            </div>
            <hr id="order-line">
            <div id="total-price"></div>
            <button id="complete-order">Complete order</button>
        `);
    }

    const titlesHtml = document.getElementById("titles");
    const pricesHtml = document.getElementById("prices");
    const totalPriceHtml = document.getElementById("total-price");

    if (!titlesHtml || !pricesHtml || !totalPriceHtml) return;

    titlesHtml.innerHTML = '';
    pricesHtml.innerHTML = '';

    totalPrice = 0; 

    orderItems.forEach((item, index) => {
        titlesHtml.insertAdjacentHTML("beforeend", `
            <div id="box">
                <div class="ordered-item">${item.name}</div>
                <button class="remove" data-index="${index}">Remove</button>
            </div>
        `);
        pricesHtml.insertAdjacentHTML("beforeend", `<p class="item-price">$${item.price}</p>`);
        totalPrice += item.price;
    });

    totalPriceHtml.innerHTML = `
        <span class="ordered-item">Total price:</span>
        <span class="item-price">$${totalPrice}</span>
    `;

    const completeBtn = document.getElementById("complete-order")

    completeBtn.addEventListener("click", e => {

        const modal = document.getElementById("modal")
        if (!modal) {

            bodyHtml.innerHTML += `
            <form id="modal">
                <h2>Enter card details</h2>
                <div id="inputs">
                    <input placeholder="Enter your name">
                    <input placeholder="Enter card number" id="ccn" type="tel" inputmode="numeric" pattern="[0-9\s]{13,19}" autocomplete="cc-number" maxlength="19" placeholder="xxxx xxxx xxxx xxxx" required> 
                    <input placeholder="Enter CVV" class="required" id="field" type="number" max="999" pattern="([0-9]|[0-9]|[0-9])" name="cvv"/>
                </div>
                <button type="submit" id="pay">Pay</button>
            </form>
        `
        }
        document.getElementById("pay").addEventListener("click", e => {
            e.preventDefault()
            bodyHtml.innerHTML = `<div id="container">
    <div id="header">
        <div>
            <p id="header-big">Jimmy's Diner</p>
            <p id="header-small">The best burgers and pizzas in town.</p>
        </div>
    </div>
</div>
`
            bodyHtml.innerHTML += menuHtml
            bodyHtml.innerHTML += `<p id="thanks">Thank you for your purchase</p>`
        })
    })


}

const addButtons = document.getElementsByClassName("add-item");

for (let button of addButtons) {
    button.addEventListener("click", e => {
        const id = Number(e.target.dataset.id);
        const item = menuData.find(menuItem => menuItem.id === id);
        orderItems.push(item);
        renderOrder();
    });
}

bodyHtml.addEventListener("click", e => {
    if (!e.target.classList.contains("remove")) return;

    const index = Number(e.target.dataset.index);

    orderItems.splice(index, 1);
    renderOrder();
});

