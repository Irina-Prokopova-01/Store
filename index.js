import { products } from "./products.js";

const templateProductCard = document.querySelector('#product')
const contenerProductCard = document.querySelector('.products')

function getProducts() {
    //api запрос

    //
    return products
}

function renderProductCard(product) {
    const clone = templateProductCard.content.cloneNode(true).querySelector('.product')
    clone.querySelector('img').src = product.img
    clone.querySelector('.product_price span').textContent = product.price
    clone.querySelector('.product_name').textContent = product.name
    contenerProductCard.append(clone)

    const btn = clone.querySelector('.add_to_cart_btn')
    btn.dataset.id = product._id
}

function init() {
    const productsList = getProducts()
    const productItem = productsList.forEach(renderProductCard)

    const btns = document.querySelectorAll('.add_to_cart_btn')
    
    btns.forEach(btn => {
        btn.addEventListener('click', (event) => {
            const productID = btn.dataset.id

            const product = products.find(product => product._id === productID)

            console.log(product)
        })

    })


    // contenerProductCard.addEventListener('click', (event) => {
    //     const button = event.target.closest('.add_to_cart_btn')
    //     if (button) {
    //         const productId = button.dataset.id
    //         const product = products.find(product=> product._id === productId)

    //         console.log(product)

    //     }

    // })

}

init()


