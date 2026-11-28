import { products, categories, user } from "../products.js";
import { openOrder, closeOrder, handleSubmitOrder } from "./order.js";
import { renderCategories, heandelAcceptCategori } from "./categories.js";
import { renderProductCard } from "./product.js";
import { basketProductsPush, renderBasketProduct } from "./basket.js";
import { initSearch, searchMessage } from "./search.js";



const burgerMenuOpen = document.querySelector('.burger__menu_btn')
const btnCatalogMenu = document.querySelector('.catalog')
const catalogMenu = document.querySelector('.catalog__menu');
const btnBasketOrder = document.querySelector('.basket__order-btn')
const modal = document.querySelector('.modal')
const btnCloseModal = document.querySelector('.modal_close_btn')
const orderForm = document.querySelector('.order_form')
const overlayBurgerNav = document.querySelector('.overlay__burger__nav')
const overlayCatalogProduct = document.querySelector('.overlay__catalog__product')
const body = document.querySelector('.body')
const formSearch = document.querySelector('.form__search')
const searchMessageTemplate = document.querySelector('#search__input-message')
const searchContainer = document.querySelector('.search__container')



// функция возвращает массив из продуктов, пока работает как заглушка
function getProducts() {
    //api запрос
    //
    return products
}

function getAllCategories() {
    return categories
}

function getUser() {
    // return user
}

// точка входа — получает список товаров и рендерит карточки каталога

async function init() {
    const user = await getUser()
    const categories = await getAllCategories()
    categories.forEach((item) => renderCategories(item, getProducts, renderProductCard, user, basketProductsPush))
    const productsList = await getProducts()

    initSearch(getProducts, renderProductCard, basketProductsPush, user)
    productsList.forEach((item) => renderProductCard(item, basketProductsPush))
    if(user) {
        const categoriStr = localStorage.getItem('savedCategory')
        heandelAcceptCategori(categoriStr, getProducts, renderProductCard, basketProductsPush)
    }
}

init()

// глобальные обработчики

btnBasketOrder.addEventListener('click', openOrder)

modal.addEventListener('click', (event) => {
    event.stopPropagation()
})

btnCloseModal .addEventListener('click', closeOrder)

orderForm.addEventListener('submit', handleSubmitOrder)


btnCatalogMenu.addEventListener('click', () => {
    catalogMenu.classList.add('catalog__menu_open')
    overlayCatalogProduct.classList.add('overlay__catalog__product_open')
    body.classList.add('no-scroll')
})

burgerMenuOpen.addEventListener('click', () => {
    overlayBurgerNav.classList.add('overlay-open')
    body.classList.add('no-scroll');
    // headerMenu.classList.toggle('header__menu-open')
})

overlayBurgerNav.addEventListener('click', () => {
    overlayBurgerNav.classList.remove('overlay-open')
  
})
