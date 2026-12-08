import { products, categories, user } from "../products.js";
import { openOrder, closeOrder, handleSubmitOrder } from "./order.js";
import { renderCategories, heandelAcceptCategori, initCategory, resetCategory } from "./categories.js";
import { renderProductCard } from "./product.js";
import { basketProductsPush, renderBasketProduct } from "./basket.js";
import { initSearch, searchMessage, resetSearch, searchFilterProducts } from "./search.js";



const burgerMenuOpen = document.querySelector('.burger__menu_btn')
const btnCatalogMenu = document.querySelector('.catalog')
// const catalogMenu = document.querySelector('.catalog__menu');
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
const btnCatalogMenuSortRating = document.querySelector('.catalog__menu_sort_rating_btn')
const btnCatalogMenuSortPrice = document.querySelector('.catalog__menu_sort_price_btn')


let sortRevers = 'decrease'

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
    return user
}

// функция сортировки продукта по цене
async function sortPrice(button, sortKey, resetCategory, resetSearch, getProducts, renderProductCard, basketProductsPush) {
    resetCategory(getProducts, renderProductCard, basketProductsPush)
    const directionSort = button.dataset['sort']
    let products = await getProducts()
    const searchStorage = localStorage.getItem('searchValue')
    if(searchStorage) {
       products = searchFilterProducts(products, searchStorage)
    }
    // const categoriStorage = localStorage.getItem('savedCategory')
    button.dataset['sort'] = 
        directionSort === 'default' ? 'increase' : 
        directionSort === 'increase' ? 'decrease' : 
            'default'
    const sortedToPrice = directionSort !== 'default' 
        ? products.toSorted((a, b) => directionSort === 'decrease' 
            ? a[sortKey] - b[sortKey] 
            : b[sortKey] - a[sortKey])
        : products
    const contenerProductCard = document.querySelector('.products')
    contenerProductCard.innerHTML = ''
    sortedToPrice.forEach((item) => renderProductCard(item, basketProductsPush))
}

// // функция сортировки продукта по цене
// async function sortPrice(button, sortKey, resetCategory, resetSearch, getProducts, renderProductCard, basketProductsPush) {
//     resetCategory(getProducts, renderProductCard, basketProductsPush)
//     resetSearch(getProducts, renderProductCard, basketProductsPush)
//     const directionSort = button.dataset['sort']
//     let products = await getProducts()
//     // const categoriStorage = localStorage.getItem('savedCategory')
//     button.dataset['sort'] = 
//         directionSort === 'default' ? 'increase' : 
//         directionSort === 'increase' ? 'decrease' : 
//             'default'
//     const sortedToPrice = directionSort !== 'default' 
//         ? products.toSorted((a, b) => directionSort === 'decrease' 
//             ? a[sortKey] - b[sortKey] 
//             : b[sortKey] - a[sortKey])
//         : products
//     const contenerProductCard = document.querySelector('.products')
//     contenerProductCard.innerHTML = ''
//     sortedToPrice.forEach((item) => renderProductCard(item, basketProductsPush))
// }

// точка входа — получает список товаров и рендерит карточки каталога
async function init() {
    const user = await getUser()
    const productsList = await getProducts()
    productsList.forEach((item) => renderProductCard(item, basketProductsPush))
    const categories = await getAllCategories()
    initCategory(categories, getProducts, renderProductCard, user, basketProductsPush, resetSearch)
    initSearch(getProducts, renderProductCard, basketProductsPush, user, resetCategory)
}

// глобальные обработчики
btnCatalogMenuSortRating.addEventListener('click', () => {
    sortPrice(btnCatalogMenuSortRating, 'rating', resetCategory, resetSearch, getProducts, renderProductCard, basketProductsPush)
})
btnCatalogMenuSortPrice.addEventListener('click', () => {
    sortPrice(btnCatalogMenuSortPrice, 'price', resetCategory, resetSearch, getProducts, renderProductCard, basketProductsPush)
})

btnBasketOrder.addEventListener('click', openOrder)

modal.addEventListener('click', (event) => {
    event.stopPropagation()
})

btnCloseModal .addEventListener('click', closeOrder)

orderForm.addEventListener('submit', handleSubmitOrder)

// btnCatalogMenu.addEventListener('click', () => {
    // catalogMenu.classList.add('catalog__menu_open')
    // overlayCatalogProduct.classList.add('overlay__catalog__product_open')
    // body.classList.add('no-scroll')
// })

burgerMenuOpen.addEventListener('click', () => {
    overlayBurgerNav.classList.add('overlay-open')
    body.classList.add('no-scroll');
    // headerMenu.classList.toggle('header__menu-open')
})

overlayBurgerNav.addEventListener('click', () => {
    overlayBurgerNav.classList.remove('overlay-open')
    
})

init()