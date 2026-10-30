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
const btnCatalogMenu = document.querySelector('.catalog')
const catalogMenu = document.querySelector('.catalog__menu');
const overlay = document.querySelector('.overlay')
const btnBasketOrder = document.querySelector('.basket__order-btn')
const modal = document.querySelector('.modal')


let basketProducts = [];

let totalBasket = 0;

// функция считает итоговую сумму корзины
function calcTotalBasket() {
    totalBasket = basketProducts.reduce((acc, p) => {
        return acc + p.price * p.count
    }, 0)
    totalBasketElement.textContent = totalBasket
}

// функция добавляет товар в корзину при клике на кнопку «Добавить в корзину» в каталоге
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
}

// функция удаляет товар из корзины целиком (убирает позицию)
function basketProductsRemove(product) {
    basketProducts = basketProducts.filter((p) => p._id !== product._id)
    replaceBasketProducts()
}

// функция очищает контейнер и полностью перерисовывает список товаров в корзине
function replaceBasketProducts(){
    basketProductsConteiner.innerHTML = ''
    basketProducts.forEach(renderBasketProduct)
    calcTotalBasket()
}

// функция возвращает массив из продуктов, пока работает как заглушка
function getProducts() {
    //api запрос
    //
    return products
}

// функция изменяет колличество позиций у одного товара
function changeCountProductBasket(product, operator) {
    basketProducts = basketProducts.map(p => {
    if (p._id === product._id) {
        return { 
            ...p, 
            count: operator === "+" 
                ? p.count + 1 
                : p.count > 1 
                    ? p.count - 1 
                    : p.count 
        }
    } else {
        return p
    }
});
replaceBasketProducts()
}

// функция создаёт одну карточку товара в корзине и навешивает на неё слушатель события
function renderBasketProduct(product) {
    const clone = basketProductTemplate.content.cloneNode(true).querySelector('.basket__product')
    clone.querySelector('.basket__product__price span').textContent = product.price
    clone.querySelector('.basket__product__name').textContent = product.name
    clone.querySelector('.basket__product__img img').src = product.img
    clone.querySelector('.basket__product__count_num').textContent = product.count
    basketProductsConteiner.append(clone)

    const btnDelete = clone.querySelector('.basket__product__delete_btn')
    btnDelete.addEventListener('click', () => basketProductsRemove(product))

    const btnMinus = clone.querySelector('.bascket__product__btn_minus')
    const btnPlus = clone.querySelector('.bascket__product__btn_plus')


    btnPlus.addEventListener('click', () => {
        changeCountProductBasket(product, "+")
    });

    
    btnMinus.addEventListener('click', () => {
        changeCountProductBasket(product, "-")
    });
    

    
    //     // перезаписать массив basketProducts на измененный через map busketProducts
    //     // в измененном массиве должен измениться счетчик продукта на + 1 
    //     // после получения измененного массива запустить функцию replace

}

// функция создаёт карточку товара в каталоге и вешает на неё слушатель «Добавить в корзину»
function renderProductCard(product) {
    const clone = templateProductCard.content.cloneNode(true).querySelector('.product')
    clone.querySelector('img').src = product.img
    clone.querySelector('.product_price span').textContent = product.price
    clone.querySelector('.product__name').textContent = product.name
    contenerProductCard.append(clone)

    const btn = clone.querySelector('.add_to_cart_btn')
    btn.addEventListener('click', () => basketProductsPush(product))
}

// функция полностью очищает корзину — обнуляет массив и перерисовывает
function clearBasket() {
    basketProducts = []
    replaceBasketProducts()

}

// точка входа — получает список товаров и рендерит карточки каталога
function init() {
    const productsList = getProducts()
    productsList.forEach(renderProductCard)
}

init()


// глобальные обработчики
btnBasketOpen.addEventListener('click', () => {
    basket.classList.toggle('basket-open')
    wrapper.classList.toggle('wrapper_basket_open')

})

burgerMenuOpen.addEventListener('click', () => {
    headerMenu.classList.toggle('header__menu-open')
})

btnBasketClear.addEventListener('click', clearBasket)

btnCatalogMenu.addEventListener('click', () => {
    catalogMenu.classList.toggle('catalog__menu-open')
})

btnBasketOrder.addEventListener('click', () => {
    overlay.classList.add('overlay-open')
})

overlay.addEventListener('click', (event) => {
    if(event.target.classList.contains('overlay')){
        overlay.classList.remove('overlay-open')
    }
})

// modal.addEventListener('click', (event) => {
//     event.stopPropagation()
// })

