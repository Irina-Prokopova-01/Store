import { products, categories, user } from "../products.js";
import { openOrder, closeOrder, handleSubmitOrder } from "./order.js";
import { renderCategories, heandelAcceptCategori, initCategory, resetCategory } from "./categories.js";
import { renderProductCard } from "./product.js";
import { basketProductsPush, renderBasketProduct } from "./basket.js";
import { initSearch, searchMessage, resetSearch } from "./search.js";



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

// функция сортировки продукта по рейтингу
function sortRating() {
    const products = getProducts()
    sortRevers = sortRevers === 'increase' 
        ? 'decrease' 
            : 'increase'
    let sortedToRating = products.toSorted((a, b) => sortRevers === 'decrease'
        ? a.rating - b.rating 
            : b.rating - a.rating
        )
    console.log(sortedToRating)
}

// функция сортировки продукта по цене
function sortPrice() {
    const products = getProducts()
    sortRevers = sortRevers ===  'increase'
        ? 'decrease' 
            : 'increase'
    let sortedToRating = products.toSorted((a, b) => sortRevers === 'decrease' 
        ? a.price - b.price 
            : b.price - a.price)
    console.log(sortedToRating)
}

// точка входа — получает список товаров и рендерит карточки каталога
async function init() {
    const user = await getUser()
    const productsList = await getProducts()
    productsList.forEach((item) => renderProductCard(item, basketProductsPush))
    const categories = await getAllCategories()
    initCategory(categories, getProducts, renderProductCard, user, basketProductsPush, resetSearch)
    initSearch(getProducts, renderProductCard, basketProductsPush, user, resetCategory)
    sortRating()
}

// глобальные обработчики
btnCatalogMenuSortRating.addEventListener('click', sortRating)
btnCatalogMenuSortPrice.addEventListener('click', sortPrice)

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