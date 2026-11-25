// import { products, categories } from "../products.js";
// import { openOrder, closeOrder, handleSubmitOrder } from "./order.js";
// import { renderCategories, heandelAcceptCategori } from "./categories.js";
// import { renderProductCard } from "./product.js";
// import { basketProductsPush } from "./basket.js";
// import { initSearch } from "./search.js";


// const burgerMenuOpen = document.querySelector('.burger__menu_btn')
// const btnCatalogMenu = document.querySelector('.catalog')
// const catalogMenu = document.querySelector('.catalog__menu');
// const btnBasketOrder = document.querySelector('.basket__order-btn')
// const modal = document.querySelector('.modal')
// const btnCloseModal = document.querySelector('.modal_close_btn')
// const orderForm = document.querySelector('.order_form')
// const overlayBurgerNav = document.querySelector('.overlay__burger__nav')
// const overlayCatalogProduct = document.querySelector('.overlay__catalog__product')
// const templateErrorMessage = document.querySelector('.template__error_message')
// const phone = document.querySelector(`input[name="phone"]`)


// // функция возвращает массив из продуктов, пока работает как заглушка
// function getProducts() {
//     //api запрос
//     //
//     return products
// }

// function getAllCategories() {
//     return categories
// }

// // Маска для отображения: +7 (913) 939-79-35
// function formatPhoneDisplay(value) {
//     let digits = value.replace(/\D/g, '')

//     // Если начинается с 8 или 7 — приводим к 7
//     if (digits.startsWith('8')) digits = '7' + digits.slice(1)
//     if (!digits.startsWith('7')) digits = '7' + digits

//     // Ограничиваем: 7 + 10 цифр = 11
//     digits = digits.slice(0, 11)

//     const rest = digits.slice(1) // без ведущей 7

//     let result = '+7'
//     if (rest.length > 0) result += ' (' + rest.slice(0, 3)
//     if (rest.length >= 3) result += ')'
//     if (rest.length > 3) result += ' ' + rest.slice(3, 6)
//     if (rest.length > 6) result += '-' + rest.slice(6, 8)
//     if (rest.length > 8) result += '-' + rest.slice(8, 10)

//     return result
// }

// function normalizePhone(value) {
//     const digits = value.replace(/\D/g, '')
//     if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
//         return '+7' + digits.slice(1)
//     }
//     return '+' + digits
// }

// const validationBody = {
//         name: {regExp: /^[A-Za-zА-Яа-я]+$/, message: 'Ошибка валидации: Имя'},
//         surname: {regExp: /^[A-Za-zА-Яа-я]+$/, message: 'Ошибка валидации: Фамилия'},
//         address: {regExp: /^.{5,}$/, message: 'Ошибка валидации: Адреса'},
//         phone: {regExp: /^\+7\d{10}$/, message: 'Ошибка валидации: Номера телефона'},  
// }

// function validation(body) {
//     const errors = {}
//     console.log(body)

//     for (let i in validationBody) {
//         const regExp = validationBody[i].regExp
//         const message = validationBody[i].message
//         const isValidity = regExp.test(body[i])
//         if(!isValidity) {
//             errors[i] = message
//         }
//     }
//     // console.log(errors)
//     return errors
// }

// function openValidationMessage(errors) {
//     document.querySelectorAll('.error_message.error_message-open').forEach((element) => {
//         element.remove()
//     })

//     for (let key in errors) {
//         // console.log(key)
//         const input = document.querySelector(`input[name="${key}"]`)
//         const inputContainer = input.closest('div')
//         const clone = templateErrorMessage.content.cloneNode(true).querySelector('.error_message')
//         clone.querySelector('.error_message_text').textContent = errors[key]
//         inputContainer.append(clone)
//         clone.classList.add('error_message-open')
//     }

// }

// function registrationFormInput(event) {
//     event.preventDefault()
//     const body = {}
//     // console.log(event)
//     const inputs = event.target.querySelectorAll('.form_input')
//     inputs.forEach(input => {     
//         let value = input.value.trim() 
//         if (input.name === 'phone') {
//             value = normalizePhone(value) 
//             input.value = value
//         }
//         body[input.name] = value
//     });
//     // console.log(body)
//     const validationMessage = validation(body)
//     console.log('errors:', validationMessage) 
//     if(Object.keys(validationMessage).length !== 0){
//         openValidationMessage(validationMessage)
        
//     }else {
//         handleSubmitOrder(event)
//     }
// }

// orderForm.addEventListener('submit', (event) => {
//     registrationFormInput(event)
// })

// // phone.addEventListener('focus', () => phone.value === '' ? phone.value = '+7' : phone.value)
// phone.addEventListener('focus', () => {
//     if (phone.value === '') phone.value = '+7'
// })
// phone.addEventListener('input', (event) => {
//     const input = event.target
//     const cursorAtEnd = input.selectionStart === input.value.length

//     const formatted = formatPhoneDisplay(input.value)

//     // Не даём удалить код страны
//     if (formatted === '+7' && input.value.replace(/\D/g, '').length === 0) {
//         input.value = '+7'
//         return
//     }

//     input.value = formatted

//     // Курсор в конец, если пользователь печатал в конце
//     if (cursorAtEnd) {
//         input.setSelectionRange(formatted.length, formatted.length)
//     }
// })

// // Запрет удаления префикса "+7"
// phone.addEventListener('keydown', (event) => {
//     if (event.key === 'Backspace' && phone.value.replace(/\D/g, '').length <= 1) {
//         event.preventDefault()
//         phone.value = '+7'
//     }
// })


// // точка входа — получает список товаров и рендерит карточки каталога

// function init() {
//     const categories = getAllCategories()
//     categories.forEach((item) => renderCategories(item, getProducts, renderProductCard, basketProductsPush))
//     const productsList = getProducts()
//     productsList.forEach((item) => renderProductCard(item, basketProductsPush, heandelAcceptCategori, getProducts))
//     initSearch(getProducts, renderProductCard, basketProductsPush)
// }

// init()

// // глобальные обработчики

// btnBasketOrder.addEventListener('click', openOrder)

// modal.addEventListener('click', (event) => {
//     event.stopPropagation()
// })

// btnCloseModal .addEventListener('click', closeOrder)

// // orderForm.addEventListener('submit', handleSubmitOrder)

// btnCatalogMenu.addEventListener('click', () => {
//     catalogMenu.classList.add('catalog__menu_open')
//     overlayCatalogProduct.classList.add('overlay__catalog__product_open')
//     body.classList.add('no-scroll')
// })

// burgerMenuOpen.addEventListener('click', () => {
//     overlayBurgerNav.classList.add('overlay-open')
//     body.classList.add('no-scroll');
//     // headerMenu.classList.toggle('header__menu-open')
// })

// overlayBurgerNav.addEventListener('click', () => {
//     overlayBurgerNav.classList.remove('overlay-open')
//     body.classList.remove('no-scroll');
// })

