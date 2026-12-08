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
            
            inputSearch.value = text
            searchMessage(text, getProducts, renderProductCard, basketProductsPush)
            contenerProductCard.innerHTML = ''
            const currentText = text.trim()
            openSearchHelp(false)
            filteredProducts
                .filter(product => product.name.toLowerCase().includes(currentText.toLowerCase))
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

//  функция инициализирует все обработчики поиска
export function initSearch (getProducts, renderProductCard, basketProductsPush, user, resetCategory) {
    
    // Слушатель для формы поиска
    inputSearch.addEventListener('input', (event) => {
        event.preventDefault()
        openSearchHelp(true)
        const value = event.target.value
        searchMessage(value, getProducts, renderProductCard, basketProductsPush, user) 
        resetCategory(getProducts, renderProductCard, basketProductsPush)
    })
    
    inputSearch.addEventListener('keydown', (e) => {
        console.log(e.key)

    })
    
    if(user) {
        const text = localStorage.getItem('searchValue')
        
        searchMessage(text, getProducts, renderProductCard, basketProductsPush, user)
    }
   

     searchBtn.addEventListener('click', (event) => {
        event.preventDefault()
        const value = inputSearch.value.trim()
        if (!value) return

        const products = getProducts()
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

        contenerProductCard.innerHTML = ''
        openSearchHelp(false)
            if (productFilter.length === 0) {
                searchContainer.textContent = 'ничего не найдено'
        } else {
            productFilter.forEach(product => renderProductCard(product, basketProductsPush))
        }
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