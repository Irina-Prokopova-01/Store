const catalogMenuLinkTemplate = document.querySelector('#catalog__menu__link')
const catalogContainer = document.querySelector('.catalog__link-list')
const catalogSubcategoriTemplate = document.querySelector('#catalog__subcategori')
const catalogSubSubcategoriTemplate = document.querySelector('#catalog__subsubcategori')
const contenerProductCard = document.querySelector('.products')
const btnProductsColumnLeft = document.querySelector('.products__column_left_btn')


export function categoryFilterProducts(products, categoriStr) {
    return products
        .filter(i => i.categories
            .some(categori => categori === categoriStr))
}

export async function resetCategory(getProducts, renderProductCard, basketProductsPush) {
    localStorage.removeItem('savedCategory')
    localStorage.removeItem('savedSubCategory')
    localStorage.removeItem('savedSubSubCategory')
    
    document.querySelectorAll('.catalog__menu__subcategories-open')
        .forEach(item => item.classList.remove('catalog__menu__subcategories-open'))
    
    document.querySelectorAll('.catalog__menu__subsubcategories_open')
        .forEach(item => item.classList.remove('catalog__menu__subsubcategories_open'))

    contenerProductCard.innerHTML = ''
    const products = await getProducts()
    products.forEach(product => renderProductCard(product, basketProductsPush))
}

// инициализация каталога — первичная отрисовка всех категорий + навешивание обработчика сброса
export async function initCategory(categories, getProducts, renderProductCard, user, basketProductsPush, resetSearch) {
    categories.forEach((item) => renderCategories(item, getProducts, renderProductCard, user, basketProductsPush, resetSearch))

    btnProductsColumnLeft.addEventListener('click', () => resetCategory(getProducts, renderProductCard, basketProductsPush))
}

//  фильтрует товары по названию категории (подкатегории/под-подкатегории) и их отрисовывает
export function heandelAcceptCategori(categoriStr, getProducts, renderProductCard, basketProductsPush) {
    console.log('ищем:', categoriStr)
    const products = getProducts()
    const filteredProducts = products
        .filter(i => i.categories
            .some(categori => categori === categoriStr))
            console.log(filteredProducts)
    contenerProductCard.innerHTML = ''
    filteredProducts.forEach((product) => renderProductCard(product, basketProductsPush, heandelAcceptCategori, getProducts))
}

// отрисовка категории со всеми её подкатегориями и под-подкатегориями, восстановление состояния меню из localStorage
export function renderCategories(categori, getProducts, renderProductCard, user, basketProductsPush, resetSearch) {
    const clone = catalogMenuLinkTemplate.content.cloneNode(true).querySelector('.catalog__link-list-item')
    const catalogCategori = clone.querySelector('.catalog__menu-link')
    catalogCategori.textContent = categori.name
    const subcategoriesContainer = clone.querySelector('.catalog__menu__subcategories')
    catalogContainer.append(clone)

    // запуск авто клика по категории после перзагрузки страницы
    const categoriStr = localStorage.getItem('savedCategory')

    if(user && categori.name === categoriStr) {
        subcategoriesContainer.classList.toggle('catalog__menu__subcategories-open')
        heandelAcceptCategori(categori.name, getProducts, renderProductCard, basketProductsPush)
    }
    
    // проходимся циклом по подкатегориям
    categori.subcategories.forEach(i => {  
        
        const cloneSubcategories = catalogSubcategoriTemplate.content.cloneNode(true).querySelector('.catalog__list-subcategori')    
        cloneSubcategories.querySelector('.catalog__list-subcategori_text').textContent = i.name
        const subSubcategoriesContainer = cloneSubcategories.querySelector('.catalog__menu__subsubcategories')
        subSubcategoriesContainer.innerHTML = ''
        subcategoriesContainer.append(cloneSubcategories)

        // запуск авто клика по подкатегории после перзагрузки страницы
         const subCategoriStr = localStorage.getItem('savedSubCategory')
         if(user && i.name === subCategoriStr) {
             //cloneSubcategories.click()
             heandelAcceptCategori(subCategoriStr, getProducts, renderProductCard, basketProductsPush)
             subSubcategoriesContainer.classList.add('catalog__menu__subsubcategories_open')
         }
        
        if(i.subcategories?.length) {
            i.subcategories.forEach(e => {
                const cloneSubSubcategories = catalogSubSubcategoriTemplate.content.cloneNode(true).querySelector('.catalog__list-subsubcategori')
                cloneSubSubcategories.textContent = e.name
                subSubcategoriesContainer.append(cloneSubSubcategories)
                
                //  слушатель для под-подкатегории
                cloneSubSubcategories.addEventListener('click', (event) => {
                    event.stopPropagation()
                    heandelAcceptCategori(e.name, getProducts, renderProductCard, basketProductsPush)
                    localStorage.setItem('savedSubSubCategory', e.name)
                })
                const subSubCategoriStr = localStorage.getItem('savedSubSubCategory')
                if(user && subSubCategoriStr === e.name) {
                    heandelAcceptCategori(subSubCategoriStr, getProducts, renderProductCard, basketProductsPush)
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
            localStorage.setItem('savedSubCategory', i.name)
        })
     
    })
    // // запуск авто клика по под-подкатегории после перзагрузки страницы
    // слушатель событий открытия и закрытия категории
    clone.addEventListener('click', (event) => {
        event.preventDefault()
        
        resetSearch(getProducts, renderProductCard, basketProductsPush)
        subcategoriesContainer.classList.toggle('catalog__menu__subcategories-open')
        heandelAcceptCategori(categori.name, getProducts, renderProductCard, basketProductsPush)
        localStorage.setItem('savedCategory', categori.name)
    })
}



