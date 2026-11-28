const basketProductTemplate = document.querySelector('#basket__product')
const basketProductsConteiner = document.querySelector('.basket__products')
const totalBasketElement = document.querySelector('.basket__total span')
const basketCountAllElement = document.querySelector('.basket__count_all')
const btnBasketOrder = document.querySelector('.basket__order-btn')
const btnBasketOpen = document.querySelector('.basket_btn')
const btnBasketClear = document.querySelector('.basket__btn_clear')
const basket = document.querySelector('.basket')
const wrapper = document.querySelector('.wrapper')
const overlayClearBasket = document.querySelector('.overlay_clear_basket')
const btnOverlayModalClearYes = document.querySelector('.overlay__modal_clear_btn_yes')
const btnOverlayModalClearNo = document.querySelector('.overlay__modal_clear_btn_no')
const body = document.querySelector('.body')

let basketProducts = [];

let totalBasket = 0;

let countBasketAll = 0;

const mobileQuery = window.matchMedia('(max-width: 750px)')

// функция полностью очищает корзину — обнуляет массив и перерисовывает
export function clearBasket() {
    basketProducts = []
    replaceBasketProducts()

}

// функция изменяет колличество позиций у одного товара
export function changeCountProductBasket(product, operator) {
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
    
// функция считает итоговую сумму корзины
export function calcTotalBasket() {
    totalBasket = basketProducts.reduce((acc, p) => {
        return acc + p.price * p.count
    }, 0)
    totalBasketElement.textContent = totalBasket
}

export function basketCountAll() {
    countBasketAll = basketProducts.reduce((acc, p) => {
        return acc + p.count
    }, 0)
    basketCountAllElement.textContent = countBasketAll

    console.log(countBasketAll)
}

// функция добавляет товар в корзину при клике на кнопку «Добавить в корзину» в каталоге
export function basketProductsPush(product) {
    if (!product) return false

    const intro = basketProducts.find(p => p._id === product._id)
    if (intro) {
        console.log('Уже есть в корзине')
        basketProducts = basketProducts.map((p) => {
            if(p._id === product._id) {
                return {...p, count: p.count + 1}
            }
            return p
        }   
    )
    } else {
        basketProducts.push({...product, count: 1}); 
          
    }  
    replaceBasketProducts()
}

// функция удаляет товар из корзины целиком (убирает позицию)
export function basketProductsRemove(product) {
    basketProducts = basketProducts.filter((p) => p._id !== product._id)
    replaceBasketProducts()
}

// функция очищает контейнер и полностью перерисовывает список товаров в корзине
export function replaceBasketProducts(){
    basketProductsConteiner.innerHTML = ''
    basketProducts.forEach(renderBasketProduct)
    calcTotalBasket()
    basketCountAll()
    btnBasketOrder.disabled = basketProducts.length === 0;
    localStorage.setItem('productInBasket', JSON.stringify(basketProducts))
}

// функция создаёт одну карточку товара в корзине и навешивает на неё слушатель события
export function renderBasketProduct(product) {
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

btnOverlayModalClearNo.addEventListener('click', () => {
    overlayClearBasket.classList.remove('overlay-open')
})

btnOverlayModalClearYes.addEventListener('click', () => {
     overlayClearBasket.classList.remove('overlay-open')
     clearBasket()
})

btnBasketOpen.addEventListener('click', () => {
    basket.classList.toggle('basket-open')
    wrapper.classList.toggle('wrapper_basket_open')

    const isOpen = basket.classList.contains('basket-open')
    const shouldLock = isOpen && mobileQuery.matches

    body.classList.toggle('no-scroll', shouldLock)
})


btnBasketClear.addEventListener('click', () => {
    overlayClearBasket.classList.add('overlay-open')
    body.classList.add('no-scroll')
})

overlayClearBasket.addEventListener('click', () => {
    overlayClearBasket.classList.remove('overlay-open')
    body.classList.remove('no-scroll')
})