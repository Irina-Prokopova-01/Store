// const formSearch = document.querySelector('.form__search')
// const searchMessageTemplate = document.querySelector('#search__input-message')
// const searchContainer = document.querySelector('.search__container')


// export function searchMessage(inputText, getProducts) {
//     if (inputText) {
//         searchContainer.classList.add('search__container-open')

//         console.log(inputText)
//         const products = getProducts()
//         const filteredProducts = products
//         .filter(i => i.name.toLowerCase().trim().includes(inputText))
//             console.log(filteredProducts)
//         const clone = searchMessageTemplate.content.cloneNode(true).querySelector('.search__message')
//         clone.querySelector('.search__message-text').textContent = filteredProducts.length !== 0 ? filteredProducts.map(i => i.name).join('\n') : 'ничего не найдено'
//         searchContainer.append(clone)

//     } else {
//         return searchContainer.classList.remove('search__container-open')
//     }
// }

//     // слушатель для формы поиска
// formSearch.addEventListener('input', (event) => {
//     searchContainer.innerHTML = ''
//     event.preventDefault()
//     const inputSearch = event.currentTarget.querySelector(`input[name="qwestion"]`).value
//     searchMessage(inputSearch) 
// })

// searchMessage()