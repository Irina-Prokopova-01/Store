const searchMessageTemplate = document.querySelector('#search__input-message')
const searchContainer = document.querySelector('.search__container')
const inputSearch = document.querySelector(`.form__search input[name="qwestion"]`)
const formSearch = document.querySelector('.form__search')
const contenerProductCard = document.querySelector('.products')
const btnSearchDelete = document.querySelector('.search__product__delete_btn')
const searchBtn = document.querySelector('.search__btn')

export function searchFilterProducts(products, str) {
    return products.filter(product => product.name.toLowerCase().includes(str.toLowerCase().trim()))
}

// Фильтрует продукты по введённому тексту и показывает подсказки в выпадающем контейнере
export function searchMessage(inputText, getProducts, renderProductCard, basketProductsPush, user) {
    if (inputText) {  
        const products = getProducts()
        const filteredProducts = products
            .filter(i => i.name
                .toLowerCase()
                .trim()
                .includes(inputText.toLowerCase())
            || i.categories
                .join(',')
                .toLowerCase()
                .trim()
                .includes(inputText.toLowerCase())
            )

        // Функция - обработчик клика по подсказке
        function handleFilter (text) {
            console.log(`как выглядит text в handleFilter ${text}`)
            inputSearch.value = text
            searchMessage(text, getProducts, renderProductCard, basketProductsPush)
            contenerProductCard.innerHTML = ''
            const currentText = text.trim()
            openSearchHelp(false)
            filteredProducts
                   .filter(product => product.name.includes(currentText))

                // .filter(product => product.name.toLowerCase().includes(currentText.toLowerCase))
                .forEach((product) => renderProductCard(product, basketProductsPush))
            localStorage.setItem('searchValue', text)
        }

        
        if(user){
            inputSearch.value = inputText
            contenerProductCard.innerHTML = ''
            filteredProducts
                .forEach((product) => renderProductCard(product, basketProductsPush))
            localStorage.setItem('searchValue', inputText)
        }  
        
        
        if(filteredProducts.length === 0) {
            searchContainer.textContent = 'ничего не найдено'
        } else {
            searchContainer.innerHTML = ''
            filteredProducts.forEach(i => {
                const clone = searchMessageTemplate.content.cloneNode(true).querySelector('.search__message-text')
                const text = i.name
                clone.textContent = text
                searchContainer.append(clone)                
                clone.addEventListener('click',() => handleFilter(text))

                // const items = searchContainer.querySelectorAll('.search__message-text')
                // console.log('items[0]:', items[0].textContent)
            })
        }                      
        
    } else {
        return searchContainer.classList.remove('search__container-open')
    }
}
// Функция открывает/закрывает выпадающий контейнер подсказок
function openSearchHelp(condition) {
    searchContainer.innerHTML = ''
    if (condition) {
        searchContainer.classList.add('search__container-open')
    } else {
        searchContainer.classList.remove('search__container-open')
    }      
}

// Функция сбрасывает поиск — очищает инпут, localStorage, контейнер карточек и заново рендерит все продукты.
export async function resetSearch (getProducts, renderProductCard, basketProductsPush) {
    searchContainer.classList.remove('search__container-open')
    inputSearch.value = ''
    localStorage.removeItem('searchValue')
    contenerProductCard.innerHTML = ''
    const products = await getProducts()
    products.forEach(product => renderProductCard(product, basketProductsPush))
}

function sortArrow(direction) {
    const items = searchContainer.querySelectorAll('.search__message-text')
    if(!items.length) return

    const current = searchContainer.querySelector('.search__message-text.active')

    let next

    if(!current) {
        next = direction === 'down' ? items[0] : items[items.length - 1]
    } else {
        next = direction === 'down'
        ? current.nextElementSibling || items[0]
        : current.previousElementSibling || items[items.length - 1]
    }
    items.forEach(el => el.classList.remove('active'))
    // console.log(`что такое ${next}`)
    console.log(next.textContent)
    next.classList.add('active')
    next.scrollIntoView({ block: 'nearest'})
}

function chooseInputStr(getProducts, renderProductCard, basketProductsPush) {
    console.log('getProducts result:', getProducts())
        const value = inputSearch.value.trim()
        console.log('1. value =', value)
        if (!value) { console.log('EXIT: empty'); return }
        if (!value) return

        const products = getProducts()
        console.log('2. products.length =', products?.length, 'sample =', products?.[0])
        const productFilter = products.filter(p =>
            p.name
                .toLowerCase()
                .trim()
                .includes(value.toLowerCase()) ||
            p.categories
            .join(',')
            .toLowerCase()
            .trim()
            .includes(value.toLowerCase())
        )
        console.log('3. productFilter.length =', productFilter.length) 

        contenerProductCard.innerHTML = ''
        console.log('4. container cleared...') 
        openSearchHelp(false)
            if (productFilter.length === 0) {
                searchContainer.textContent = 'ничего не найдено'
        } else {
            productFilter.forEach(product => renderProductCard(product, basketProductsPush))
            console.log('5. rendered, children =', contenerProductCard.children.length)
        }
}

//  функция инициализирует все обработчики поиска
export function initSearch (getProducts, renderProductCard, basketProductsPush, user, resetCategory) {
    
    // Слушатель для формы поиска
    inputSearch.addEventListener('input', (event) => {
        event.preventDefault()
        openSearchHelp(true)
        const value = event.target.value
        console.log(value)
        searchMessage(value, getProducts, renderProductCard, basketProductsPush, user) 
        resetCategory(getProducts, renderProductCard, basketProductsPush)
    })
    
    inputSearch.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') { 
            e.preventDefault()
            sortArrow('down')
            return 
        }
        if (e.key === 'ArrowUp') { 
            e.preventDefault()
            sortArrow('up') 
            return 
        }

        if (e.key === 'Enter') {
            e.preventDefault()

            const active = searchContainer.querySelector('.search__message-text.active')
            if (active) {
                active.click()
                active.classList.remove('active')
            } else {
                chooseInputStr(getProducts, renderProductCard, basketProductsPush)
            }
        }
    })
    
    if(user) {
        const text = localStorage.getItem('searchValue')
        
        searchMessage(text, getProducts, renderProductCard, basketProductsPush, user)
    }
   

     searchBtn.addEventListener('click', (event) => {
        event.preventDefault()
        chooseInputStr(getProducts, renderProductCard, basketProductsPush)
    })

    btnSearchDelete.addEventListener('click', (event) => {
        resetSearch(getProducts, renderProductCard, basketProductsPush)
        // resetCategory(getProducts, renderProductCard, basketProductsPush)
    })
}

// Отменяет стандартную отправку формы (preventDefault), чтобы страница не перезагружалась при нажатии Enter в поле поиска
formSearch.addEventListener('submit', (event) => {
    event.preventDefault()
})