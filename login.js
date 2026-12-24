import { api } from "./api.js"

const loginForma = document.querySelector('.login__form')
const formAutotisation = document.querySelector('.form_autorisation')
const formErrorMessageTemplate = document.querySelector('.template__error_message')



// const dataLoginsPasswords = [
//     {
//         email: 'Irina',
//         password: '123456'
//     }
// ]

function validationLogin(body) {
    const {email, password} = body
    if (email === '') {
        return 'Заполните поле с логином'
    }
    if (email.length <= 3) {
        return 'Логин не может быть короче 3 символов'
    } 
    if (email.length > 20) {
        return 'Логин не может быть длиннее 20 символов'
    }
    return ''
}

function validationPassword(body) {
    const {email, password} = body
    if (password === '') {
        return 'Заполните поле с паролем'
    }
    if (password.length < 6) {
        return 'Пароль не может быть короче 6 символов'
    } 
    if (password.length > 30) {
        return 'Пароль не может быть длиннее 30 символов'
    }
    return ''
}

function openValidationMessageLoginPassword (errors) {

    document.querySelectorAll('.error_message.error_message-open').forEach(el => el.remove())

    for (let key in errors) {
        // if (errors[key] === '') continue 
        const clone = formErrorMessageTemplate.content.cloneNode(true).querySelector('.error_message')
        const input = document.querySelector(`input[name="${key}"]`)
        const inputContainer = input.closest('div')
        clone.querySelector('.error_message_text').textContent = errors[key]
        inputContainer.append(clone)
        clone.classList.add('error_message-open')
    }
}



async function loginFormInput(event){
    event.preventDefault()

    const errors = {email: '', password: ''}

    const body = {}
    const inputs = event.target.querySelectorAll('.login__input')
    inputs.forEach(input => {
        // console.log(input)
        body[input.name] = input.value
    });
    console.log(body)


    errors.email = validationLogin(body)
    errors.password = validationPassword(body)
    // console.log(body)
    console.log(errors)

    openValidationMessageLoginPassword (errors)

    const response = await api.login(body)
    console.log('response.status:', response.status)
    const res = await response.json()
    console.log(res)

    const isNotErrors = Object.entries(errors).every(err => err[1] === '')
    if (isNotErrors) {
        const userLogin = res.email === body.email && res.password === body.password

        if (userLogin || response.status === 200) {
            formAutotisation.classList.remove('form_registration-open')
            return window.location.href = './store/index.html'
        } else {
            formAutotisation.classList.add('form_registration-open')
        }
    }

}


loginForma.addEventListener('submit', loginFormInput)