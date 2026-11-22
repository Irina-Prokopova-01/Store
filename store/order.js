const overlay = document.querySelector('.overlay')
const overlayMakeOrder = document.querySelector('.overlay_make_order')
const body = document.querySelector('.body')

export function handleSubmitOrder(event){
    event.preventDefault()
    const body = {}
    const inputs = event.target.querySelectorAll('.form_input')
    inputs.forEach((input) => {
        body[input.name] = input.value
    })
    overlay.classList.remove('overlay-open')
    overlayMakeOrder.classList.add('overlay-open')
}

export function openOrder() {
    overlay.classList.add('overlay-open')
    body.classList.add('no-scroll')
}

export function closeOrder() {
    overlay.classList.remove('overlay-open')
    body.classList.remove('no-scroll')
}

overlay.addEventListener('click', closeOrder)

overlayMakeOrder.addEventListener('click', () => {
    overlayMakeOrder.classList.remove('overlay-open')
})