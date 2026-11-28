const templateProductCard = document.querySelector('#product')
const contenerProductCard = document.querySelector('.products')

// функция создаёт карточку товара в каталоге и вешает на неё слушатель «Добавить в корзину»
export function renderProductCard(product, basketProductsPush, heandelAcceptCategori, getProducts) {
    const clone = templateProductCard.content.cloneNode(true).querySelector('.product')
    clone.querySelector('img').src = product.img
    clone.querySelector('.product_price span').textContent = product.price
    clone.querySelector('.product__name').textContent = product.name
    clone.querySelector('.product__rate span').textContent = product.rating
    const categoriesContainer = clone.querySelector('.product__categories')
    categoriesContainer.innerHTML = ''
    product.categories.forEach(i => {
        const link = document.createElement('a')
        link.classList.add('product__categorie__link')
        categoriesContainer.append(link)
        link.textContent = i

        link.addEventListener('click', (event) => {
            event.preventDefault()
            heandelAcceptCategori(i, getProducts, renderProductCard, basketProductsPush)
        })
    //   Слушатель который при клике на карточку перенаправляет на страницу подробного описания продукта
        const productImage = clone.querySelector('.product_image')
        productImage.addEventListener('click', () => {
            window.location.href = '/product-page/product-page.html'
        })
    })
    contenerProductCard.append(clone)

    const btn = clone.querySelector('.add_to_cart_btn')
    btn.addEventListener('click', () => basketProductsPush(product))

}

