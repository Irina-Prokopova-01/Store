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

const basketProducts = [];

function basketProductsPush(product) {
    if (!product) {
        return false
        }

    const intro = basketProducts.find(p => p._id === product._id)
    if (intro) {
        console.log('Уже есть в корзине')
        return false
    }

    basketProducts.push(product);  
    console.log('Basket:', basketProducts)
    return true
}



function getProducts() {
    //api запрос

    //
    return products
}

function renderBasketProduct(product) {

    console.log('Это корзина', basketProducts)

    const add = basketProductsPush(product)
    if (add === false) { 
        return
    }

    const clone = basketProductTemplate.content.cloneNode(true).querySelector('.basket__product')
    clone.querySelector('.basket__product__price span').textContent = product.price
    clone.querySelector('.basket__product__name').textContent = product.name
    basketProductsConteiner.append(clone)

    const btnDelete = clone.querySelector('.basket__product__delete_btn')
    btnDelete.addEventListener('click', () => clone.remove())
}



function renderProductCard(product) {
    const clone = templateProductCard.content.cloneNode(true).querySelector('.product')
    clone.querySelector('img').src = product.img
    clone.querySelector('.product_price span').textContent = product.price
    clone.querySelector('.product_name').textContent = product.name
    contenerProductCard.append(clone)

    const btn = clone.querySelector('.add_to_cart_btn')
    btn.addEventListener('click', () => renderBasketProduct(product))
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



