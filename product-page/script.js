const overlay = document.querySelector('.overlay')
const btnOverlay = document.querySelector('.overlay__btn')
const form = document.querySelector('.form')
const stars = document.querySelectorAll('.star__btn')
const errorMessage = document.querySelector('.error_message')
const btnFormContainer = document.querySelector('.form__container_btn')
const formContainerTextarea = document.querySelector('.form__text')
const btnProductAddToBasket = document.querySelector('.basket__order-btn')
const btnReturn = document.querySelector('.return__btn')

const basketProductsConteiner = document.querySelector('.basket__products')
const btnBasketOrder = document.querySelector('.basket__order-btn')


let starRating = 0

function openModal() {
    overlay.classList.add('overlay-open')
    formContainerTextarea.value = ""
}

function handleSubmit(event) {
    event.preventDefault()
    const textArea = event.target.querySelector('.form__text')
    let text = textArea.value.trim();
    console.log(text)  
    if(starRating !== 0) {
        const body = {
            comment: text,
            rating: starRating,
        }
    }

    if (starRating === 0) {
        errorMessage.classList.add('error_message-open');
    } 

    if (starRating !== 0 || text && starRating !== 0) {
        openModal()
    } 
}

function starActiv() {
    stars.forEach((star, index) => {
    star.addEventListener('click', (event) => {
        errorMessage.classList.remove('error_message-open');
        console.log(event.target)
        starRating = index + 1;
        // btnFormContainer.disabled = starRating === 0;
        console.log(index)
        stars.forEach((e, i) => {
            console.log(i)
            if (i <= index) {
                e.style.backgroundImage = 'url("/img/star-active.svg")'
                }
            })
        })
    })
}

starActiv()


form.addEventListener('submit', handleSubmit)

overlay.addEventListener('click', () =>{
    overlay.classList.remove('overlay-open')
})

btnOverlay.addEventListener('click', () => {
    overlay.classList.remove('overlay-open')
})


// слушатель который возвращает пользователя на предыдущую страницу
btnReturn.addEventListener('click', () => {
    window.history.back()
})
