const burgerMenuOpen = document.querySelector('.burger__menu_btn')
const overlayBurgerNav = document.querySelector('.overlay__burger__nav')
const body = document.querySelector('body')

burgerMenuOpen.addEventListener('click', () => {
    overlayBurgerNav.classList.add('overlay-open')
    body.classList.add('no-scroll');
    // headerMenu.classList.toggle('header__menu-open')
})

overlayBurgerNav.addEventListener('click', () => {
    overlayBurgerNav.classList.remove('overlay-open')
  
})