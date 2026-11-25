const overlay = document.querySelector('.overlay')
const btnOverlay = document.querySelector('.overlay__btn')
const form = document.querySelector('.form')

function openModal() {
    overlay.classList.add('overlay-open')
}

function handleSubmit(event) {
    event.preventDefault()


    openModal()
}

form.addEventListener('submit', handleSubmit)

overlay.addEventListener('click', () =>{
    overlay.classList.remove('overlay-open')
})

btnOverlay.addEventListener('click', () => {
    overlay.classList.remove('overlay-open')
})