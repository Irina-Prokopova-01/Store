const catalogMenuLinkTemplate = document.querySelector('#catalog__menu__link')
const catalogContainer = document.querySelector('.catalog__link-list')
const catalogSubcategoriTemplate = document.querySelector('#catalog__subcategori')
const catalogSubSubcategoriTemplate = document.querySelector('#catalog__subsubcategori')
const contenerProductCard = document.querySelector('.products')

let body = {}


export function heandelAcceptCategori(categoriStr, getProducts, renderProductCard, basketProductsPush) {
    console.log('ищем:', categoriStr)
    const products = getProducts()
    const filteredProducts = products
        .filter(i => i.categories
            .some(categori => categori === categoriStr))
            console.log(filteredProducts)
    contenerProductCard.innerHTML = ''
    filteredProducts.forEach((product) => renderProductCard(product, basketProductsPush, heandelAcceptCategori, getProducts))

    localStorage.setItem('savedCategory', categoriStr)
}

export function renderCategories(categori, getProducts, renderProductCard, user, basketProductsPush) {
    const clone = catalogMenuLinkTemplate.content.cloneNode(true).querySelector('.catalog__link-list-item')
    const catalogCategori = clone.querySelector('.catalog__menu-link')
    catalogCategori.textContent = categori.name
    const subcategoriesContainer = clone.querySelector('.catalog__menu__subcategories')
    catalogContainer.append(clone)

    // проходимся циклом по подкатегориям
    categori.subcategories.forEach(i => {  
        
        const cloneSubcategories = catalogSubcategoriTemplate.content.cloneNode(true).querySelector('.catalog__list-subcategori')    
        cloneSubcategories.querySelector('.catalog__list-subcategori_text').textContent = i.name
        const subSubcategoriesContainer = cloneSubcategories.querySelector('.catalog__menu__subsubcategories')
        subSubcategoriesContainer.innerHTML = ''
        subcategoriesContainer.append(cloneSubcategories)
   
        if(i.subcategories?.length) {
            i.subcategories.forEach(e => {
                const cloneSubSubcategories = catalogSubSubcategoriTemplate.content.cloneNode(true).querySelector('.catalog__list-subsubcategori')
                cloneSubSubcategories.textContent = e.name
                subSubcategoriesContainer.append(cloneSubSubcategories)

                //  слушатель для под-подкатегории
                cloneSubSubcategories.addEventListener('click', (event) => {
                    event.stopPropagation()
                    heandelAcceptCategori(e.name, getProducts, renderProductCard, basketProductsPush)
                })

            // запуск авто клика по под-подкатегории после перзагрузки страницы
            const subSubCategoriStr = localStorage.getItem('savedSubSubCategory')
            if(user && e.name === subSubCategoriStr) {
                // body.push(savedSubSubCategory)
                // console.log(body)
                clone.click()
            }
            })

        } else {
            subSubcategoriesContainer.remove()
        }

        // слушатель событий открытия и закрытия подкатегории
        cloneSubcategories.addEventListener('click', (event) => {
            event.stopPropagation() 
            subSubcategoriesContainer.classList.toggle('catalog__menu__subsubcategories_open')
            heandelAcceptCategori(i.name, getProducts, renderProductCard, basketProductsPush)
        })
        // запуск авто клика по подкатегории после перзагрузки страницы
        const subCategoriStr = localStorage.getItem('savedSubCategory')
        if(user && i.name === subCategoriStr) {
            clone.click()
        }
    })

    // слушатель событий открытия и закрытия категории
    clone.addEventListener('click', (event) => {
        event.preventDefault()
        subcategoriesContainer.classList.toggle('catalog__menu__subcategories-open')
        heandelAcceptCategori(categori.name, getProducts, renderProductCard, basketProductsPush)
    })

    // запуск авто клика по категории после перзагрузки страницы
    const categoriStr = localStorage.getItem('savedCategory')
    if(user && categori.name === categoriStr) {
        console.log(body)
        clone.click()
    }
}