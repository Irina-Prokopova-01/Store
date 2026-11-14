import { products, categories } from "./products.js";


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
const btnCloseModal = document.querySelector('.modal_close_btn')
const orderForm = document.querySelector('.order_form')
const btnModalMakeOrder = document.querySelector('.modal__btn_make_oder')
const overlayMakeOrder = document.querySelector('.overlay_make_order')
const basketCountAllElement = document.querySelector('.basket__count_all')
const overlayClearBasket = document.querySelector('.overlay_clear_basket')
const btnOverlayModalClearYes = document.querySelector('.overlay__modal_clear_btn_yes')
const btnOverlayModalClearNo = document.querySelector('.overlay__modal_clear_btn_no')
const catalogList = document.querySelector('.catalog__list')
const overlayBurgerNav = document.querySelector('.overlay__burger__nav')
const overlayCatalogProduct = document.querySelector('.overlay__catalog__product')
const body = document.querySelector('.body')
const catalogMenuLinkTemplate = document.querySelector('#catalog__menu__link')
const catalogContainer = document.querySelector('.catalog__link-list')
const catalogLinkListCategoriLeft = document.querySelector('.catalog__link_list_categori_left')
const searchBtn = document.querySelector('.search__btn')
const searchInput = document.querySelector('.search__input')
const formSearch = document.querySelector('.form__search')




let basketProducts = [];

let totalBasket = 0;

let countBasketAll = 0;
    

function handleSubmitOrder(event){
    event.preventDefault()
    const body = {}
    const inputs = event.target.querySelectorAll('.form_input')
    inputs.forEach((input) => {
        body[input.name] = input.value
    })
    overlay.classList.remove('overlay-open')
    overlayMakeOrder.classList.add('overlay-open')
    console.log(body)


}

// функция считает итоговую сумму корзины
function calcTotalBasket() {
    totalBasket = basketProducts.reduce((acc, p) => {
        return acc + p.price * p.count
    }, 0)
    totalBasketElement.textContent = totalBasket
}

function basketCountAll() {
    countBasketAll = basketProducts.reduce((acc, p) => {
        return acc + p.count
    }, 0)
    basketCountAllElement.textContent = countBasketAll

    console.log(countBasketAll)
}

// функция добавляет товар в корзину при клике на кнопку «Добавить в корзину» в каталоге
function basketProductsPush(product) {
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
function basketProductsRemove(product) {
    basketProducts = basketProducts.filter((p) => p._id !== product._id)
    replaceBasketProducts()
}

// функция очищает контейнер и полностью перерисовывает список товаров в корзине
function replaceBasketProducts(){
    basketProductsConteiner.innerHTML = ''
    basketProducts.forEach(renderBasketProduct)
    calcTotalBasket()
    basketCountAll()
    btnBasketOrder.disabled = basketProducts.length === 0;
}

// функция возвращает массив из продуктов, пока работает как заглушка
function getProducts() {
    //api запрос
    //
    return products
}

function getAllCategories() {
    return categories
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
    clone.querySelector('.product__rate').textContent = product.rating
    const categoriesContainer = clone.querySelector('.product__categories')
    categoriesContainer.innerHTML = ''
    product.categories.forEach(i => {
        const link = document.createElement('a')
        link.classList.add('product__categorie__link')
        categoriesContainer.append(link)
        link.textContent = i
    })
    contenerProductCard.append(clone)

    const btn = clone.querySelector('.add_to_cart_btn')
    btn.addEventListener('click', () => basketProductsPush(product))
}

function heandelAcceptCategori(categoriStr) {
    console.log('ищем:', JSON.stringify(categoriStr))
    const products = getProducts()
    const filteredProducts = products
        .filter(i => i.categories
            .some(categori => categori === categoriStr))
            console.log(filteredProducts)
    contenerProductCard.innerHTML = ''
    filteredProducts.forEach(renderProductCard)
    
}

function renderCategories(categori) {
    const clone = catalogMenuLinkTemplate.content.cloneNode(true).querySelector('.catalog__link-list-item')
    catalogContainer.append(clone)
    
    const catalogCategori = clone.querySelector('.catalog__menu-link')
    catalogCategori.textContent = categori.name
    const subcategoriesContainer = clone.querySelector('.catalog__menu__subcategories')
    const subSubcategoriesContainer = clone.querySelector('.catalog__menu__subsubcategories')
    categori.subcategories.forEach(i => {
        const element_div = document.createElement('div')
        element_div.classList.add('catalog__list-subcategori_div')
        const element_btn = document.createElement('button')
        element_btn.classList.add('catalog__list-subcategori_btn')
        element_btn.type = 'button'
        const element_img = document.createElement('img')
        element_img.classList.add('catalog__list-subcategori_img')
        element_img.src = './img/plus.svg'
        const element = document.createElement('li')
        element.classList.add('catalog__list-subcategori')
        const elementP = document.createElement('p')
        elementP.classList.add('catalog__list-subcategori_text')
        // subcategoriesContainer.append(element_btn)
        subcategoriesContainer.append(element_div)
        subcategoriesContainer.append(element)
        element.append(element_div)
        element_btn.append(element_img)
        element.append(element_btn)
        element.append(elementP)
        element_div.append(element_btn)
        element_div.append(elementP)
        elementP.textContent = i.name
        if(i.name?.length) {
            const elenemtUl = document.createElement('ul')
            elenemtUl.classList.add('catalog__menu__subsubcategories')
            i.subcategories.forEach(e => {
                const elementLi = document.createElement('li')
                elementLi.classList.add('catalog__list-subsubcategori')
                elementLi.textContent = e.name
                elenemtUl.append(elementLi)

                elementLi.addEventListener('click', () => {
                    heandelAcceptCategori(e.name)
                })
        })

                
        // слушатель событий открытия и закрытия подкатегории
        element_div.addEventListener('click', (event) => {
            // event.preventDefault()
            elenemtUl.classList.toggle('catalog__menu__subsubcategories_open')
            heandelAcceptCategori(i.name)
        })
        element.append(elenemtUl)
        }


    })
    // console.log(catalogContainer)

    const catalogLinkListCategoriImg = clone.querySelector('.catalog__link_list_categori_img')

    // слушатель событий открытия и закрытия категории
    catalogCategori.addEventListener('click', (event) => {
        event.preventDefault()
        // event.stopPropagation()
        subcategoriesContainer.classList.toggle('catalog__menu__subcategories-open')
        heandelAcceptCategori(categori.name)
    })

    catalogLinkListCategoriImg.addEventListener('click', () => {      
        subcategoriesContainer.classList.toggle('catalog__menu__subcategories-open')
        heandelAcceptCategori(categori.name)
    })
}

// функция полностью очищает корзину — обнуляет массив и перерисовывает
function clearBasket() {
    basketProducts = []
    replaceBasketProducts()

}

// точка входа — получает список товаров и рендерит карточки каталога
function init() {
    const categories = getAllCategories()
    categories.forEach(renderCategories)
    const productsList = getProducts()
    productsList.forEach(renderProductCard)
}

init()

// глобальные обработчики
btnBasketOpen.addEventListener('click', () => {
    basket.classList.toggle('basket-open')
    wrapper.classList.toggle('wrapper_basket_open')

})

// burgerMenuOpen.addEventListener('click', () => {
//     headerMenu.classList.toggle('header__menu-open')
// })

btnBasketClear.addEventListener('click', () => {
    overlayClearBasket.classList.add('overlay-open')
})


btnBasketOrder.addEventListener('click', () => {
    overlay.classList.add('overlay-open')
})

overlay.addEventListener('click', () => {
    overlay.classList.remove('overlay-open')
})

modal.addEventListener('click', (event) => {
    event.stopPropagation()
})

btnCloseModal .addEventListener('click', () => {
    overlay.classList.remove('overlay-open')
})

orderForm.addEventListener('submit', handleSubmitOrder)

btnOverlayModalClearNo.addEventListener('click', () => {
    overlayClearBasket.classList.remove('overlay-open')
})

btnOverlayModalClearYes.addEventListener('click', () => {
     overlayClearBasket.classList.remove('overlay-open')
     clearBasket()
})

overlayMakeOrder.addEventListener('click', () => {
    overlayMakeOrder.classList.remove('overlay-open')
})

btnCatalogMenu.addEventListener('click', () => {
    catalogMenu.classList.add('catalog__menu_open')
    overlayCatalogProduct.classList.add('overlay__catalog__product_open')
    body.classList.add('no-scroll')

})

// overlayCatalogProduct.addEventListener('click', () => {
//     overlayCatalogProduct.classList.remove('overlay__catalog__product_open')
//     body.classList.remove('no-scroll');
// })

burgerMenuOpen.addEventListener('click', () => {
    overlayBurgerNav.classList.add('overlay-open')
    body.classList.add('no-scroll');
    // headerMenu.classList.toggle('header__menu-open')
})

overlayBurgerNav.addEventListener('click', () => {
    overlayBurgerNav.classList.remove('overlay-open')
    body.classList.remove('no-scroll')
})

// слушатель для формы поиска
formSearch.addEventListener('submit', (event) => {
    event.preventDefault()
    const inputSearch = event.currentTarget.querySelector(`input[name="qwestion"]`).value
    console.log(inputSearch)
})





