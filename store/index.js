import { products, categories } from "../products.js";
import { openOrder, closeOrder, handleSubmitOrder } from "./order.js";
import { renderCategories } from "./categories.js";
import { renderProductCard } from "./product.js";
import { basketProductsPush } from "./basket.js";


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


export function searchMessage(inputText) {
    if (inputText) {
        
        console.log(inputText)
        const products = getProducts()
        const filteredProducts = products
        .filter(i => i.name.toLowerCase().trim().includes(inputText))
            console.log(filteredProducts)
        const clone = searchMessageTemplate.content.cloneNode(true).querySelector('.search__message')
        clone.querySelector('.search__message-text').textContent = filteredProducts.length !== 0 ? filteredProducts.map(i => i.name).join('\n') : 'ничего не найдено'
        searchContainer.append(clone)

    } else {
        return searchContainer.classList.remove('search__container-open')
    }
}

    // слушатель для формы поиска
formSearch.addEventListener('input', (event) => {
    searchContainer.innerHTML = ''
    searchContainer.classList.add('search__container-open')
    event.preventDefault()
    const inputSearch = event.currentTarget.querySelector(`input[name="qwestion"]`).value
    searchMessage(inputSearch) 
})

// searchMessage()



// точка входа — получает список товаров и рендерит карточки каталога

function init() {
    const categories = getAllCategories()
    categories.forEach((item) => renderCategories(item, getProducts, renderProductCard))
    const productsList = getProducts()
    searchMessage(getProducts)
    productsList.forEach((item) => renderProductCard(item, basketProductsPush))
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



