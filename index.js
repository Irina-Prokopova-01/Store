import { products } from "./products.js";

const templateProductCard = document.querySelector('#product')
const contenerProductCard = document.querySelector('.products')
const btnBasketOpen = document.querySelector('.basket_btn')
const basket = document.querySelector('.basket')
const wrapper = document.querySelector('.wrapper')
const basketProductTemplate = document.querySelector('#basket__product')
const basketProductsConteiner = document.querySelector('.basket__products')
const burgerMenuOpen = document.querySelector('.burger__menu_btn')
const headerMenu = document.querySelector('.header__menu');
const totalBasketElement = document.querySelector('.basket__total span')
const btnBasketClear = document.querySelector('.basket__btn_clear')


let basketProducts = [];

let totalBasket = 0;

function calcTotalBasket() {
    totalBasket = basketProducts.reduce((acc, i) => {
        return acc + i.price
    }, 0)

    totalBasketElement.textContent = totalBasket
}

function basketProductsPush(product) {
    if (!product) return false

    const intro = basketProducts.find(p => p._id === product._id)
    if (intro) {
        console.log('Уже есть в корзине')
        return false
    } else {
        basketProducts.push({...product, count: 1}); 
     
        replaceBasketProducts()
    }

    console.log('Basket:', basketProducts)   
}

function basketProductsRemove(product) {
    basketProducts = basketProducts.filter((p) => p._id !== product._id)
    replaceBasketProducts()
}

function replaceBasketProducts(){
    basketProductsConteiner.innerHTML = ''
    basketProducts.forEach(renderBasketProduct)
    calcTotalBasket()
}

 
function getProducts() {
    //api запрос

    //
    return products
}

function renderBasketProduct(product) {

    console.log('Это корзина', basketProducts)

    const clone = basketProductTemplate.content.cloneNode(true).querySelector('.basket__product')
    clone.querySelector('.basket__product__price span').textContent = product.price
    clone.querySelector('.basket__product__name').textContent = product.name
    clone.querySelector('.basket__product__img img').src = product.img
    basketProductsConteiner.append(clone)

    const btnDelete = clone.querySelector('.basket__product__delete_btn')
    btnDelete.addEventListener('click', () => basketProductsRemove(product))

    const btnMinus = clone.querySelector('.bascket__product__btn_minus')
    const btnPlus = clone.querySelector('bascket__product__btn_plus')
    // btnPlus.addEventListener('click', () => {
    //     basketProducts()
    //     // перезаписать массив basketProducts на измененный через map busketProducts
    //     // в измененном массиве должен измениться счетчик продукта на + 1 
    //     // после получения измененного массива запустить функцию replace

    // })
}



function renderProductCard(product) {
    const clone = templateProductCard.content.cloneNode(true).querySelector('.product')
    clone.querySelector('img').src = product.img
    clone.querySelector('.product_price span').textContent = product.price
    clone.querySelector('.product__name').textContent = product.name
    contenerProductCard.append(clone)

    const btn = clone.querySelector('.add_to_cart_btn')
    btn.addEventListener('click', () => basketProductsPush(product))
}

function clearBasket() {
    basketProducts = []
    replaceBasketProducts()

}

function init() {
    const productsList = getProducts()
    productsList.forEach(renderProductCard)
}

init()

btnBasketOpen.addEventListener('click', () => {
    basket.classList.toggle('basket-open')
    wrapper.classList.toggle('wrapper_basket_open')

})

burgerMenuOpen.addEventListener('click', () => {
    headerMenu.classList.toggle('header__menu-open')
})

btnBasketClear.addEventListener('click', clearBasket)

// import { products } from "./products.js";

// const templateProductCard = document.querySelector("#product");
// const contenerProductCard = document.querySelector(".products");
// const btnBasketOpen = document.querySelector(".basket_btn");
// const basket = document.querySelector(".basket");
// const wrapper = document.querySelector(".wrapper");
// const basketProductTemplate = document.querySelector("#basket__product");
// const basketProductsConteiner = document.querySelector(".basket__products");
// const burgerMenuOpen = document.querySelector('.burger__menu_btn')
// const headerMenu = document.querySelector('.header__menu');
// const basketTotal = document.querySelector(".basket__options p span");

// let basketProducts = [];

// function basketProductsPush(product) {
//   if (!product) return false;
//   const alreadyInBasket = basketProducts.some((item) => item._id === product._id);
//   if (alreadyInBasket) return false;
// //   basketProducts.push(product);
//   basketProducts = [...basketProducts, product];
//   return true;
// }

// function getProducts() {
//   return products;
// }

// function renderBasketTotal() {
//   const total = basketProducts.reduce((sum, p) => sum + p.price, 0);
//   basketTotal.textContent = total;
// }

// function renderBasketProducts() {
//   basketProductsConteiner.replaceChildren();

//   basketProducts.forEach((product) => {
//     const clone = basketProductTemplate.content
//       .cloneNode(true)
//       .querySelector(".basket__product");

//     clone.querySelector(".basket__product__price span").textContent = product.price;
//     clone.querySelector(".basket__product__name").textContent = product.name;

//     // product захвачен замыканием — dataset не нужен
//     clone.querySelector(".basket__product__delete_btn").addEventListener("click", () => {
//       basketProducts = basketProducts.filter((item) => item._id !== product._id);

//       renderBasketProducts();
//     });

//     basketProductsConteiner.append(clone);
//   });

//   renderBasketTotal();
// }

// function renderBasketProduct(product) {
//   if (!basketProductsPush(product)) return;
//   renderBasketProducts();
// }

// function renderProductCard(product) {
//   const card = templateProductCard.content
//     .cloneNode(true)
//     .querySelector(".product");

//   card.querySelector("img").src = product.img;
//   card.querySelector(".product_price span").textContent = product.price;
//   card.querySelector(".product_name").textContent = product.name;

//   // тоже замыкание на product
//   card.querySelector(".add_to_cart_btn").addEventListener("click", () => {
//     renderBasketProduct(product);
//   });

//   contenerProductCard.append(card);
// }

// function init() {
//   getProducts().forEach(renderProductCard);
// }

// init();

// btnBasketOpen.addEventListener("click", () => {
//   basket.classList.toggle("basket-open");
//   wrapper.classList.toggle("wrapper_basket_open");
// });

// burgerMenuOpen.addEventListener('click', () => {
//    headerMenu.classList.toggle('header__menu-open')
// })