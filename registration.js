import { api } from "./api.js"

const registrationForm = document.querySelector('.registration__form')
const phone = document.querySelector(`input[name="phone"]`)
const surnameForm = document.querySelector(`input[name="lastName"]`)
const nameForm = document.querySelector(`input[name="firstName"]`)
const templateErrorMessage = document.querySelector('.template__error_message')
const errorMessage = document.querySelector('.error_message')
const button = document.querySelector('.form__button')


const phoneRegExp = /^\+7\d{10}$/


const validationBody = {
        firstName: {regExp: /^[A-Za-zА-Яа-я]+$/, message: 'Ошибка валидации: Имя'},
        lastName: {regExp: /^[A-Za-zА-Яа-я]+$/, message: 'Ошибка валидации: Фамилия'},
        email: {regExp: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: 'Ошибка валидации: Email'},
        phone: {regExp: /^\+7\d{10}$/, message: 'Ошибка валидации: Номера телефона'},
        password: {regExp: /^(?=.*[A-Za-zА-Яа-я])(?=.*\d)\S{8,64}$/, message: 'Ошибка валидации: Пароль должен содержать есть хотя бы одну букву (лат. или рус.), хотя бы одну цифру и быть не менее 8 символов'},
    
}

// Маска для отображения: +7 (913) 939-79-35
function formatPhoneDisplay(value) {
    let digits = value.replace(/\D/g, '')

    // Если начинается с 8 или 7 — приводим к 7
    if (digits.startsWith('8')) digits = '7' + digits.slice(1)
    if (!digits.startsWith('7')) digits = '7' + digits

    // Ограничиваем: 7 + 10 цифр = 11
    digits = digits.slice(0, 11)

    const rest = digits.slice(1) // без ведущей 7

    let result = '+7'
    if (rest.length > 0) result += ' (' + rest.slice(0, 3)
    if (rest.length >= 3) result += ')'
    if (rest.length > 3) result += ' ' + rest.slice(3, 6)
    if (rest.length > 6) result += '-' + rest.slice(6, 8)
    if (rest.length > 8) result += '-' + rest.slice(8, 10)

    return result
}

function normalizePhone(value) {
    const digits = value.replace(/\D/g, '')
    if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
        return '+7' + digits.slice(1)
    }
    return '+' + digits
}

function validation(body) {
    const errors = {}
    console.log(body)

    for (let i in validationBody) {
        const regExp = validationBody[i].regExp
        const message = validationBody[i].message
        const isValidity = regExp.test(body[i])
        if(!isValidity) {
            errors[i] = message
        }
        if (body.password !== body.confirmpassword) {
            errors.confirmpassword = 'Пароли не совпадают'
        } 
    }
    // console.log(errors)
    return errors
}

function openValidationMessage(errors) {
    document.querySelectorAll('.error_message.error_message-open').forEach((element) => {
        element.remove()
    })

    for (let key in errors) {
        // console.log(key)
        const input = document.querySelector(`input[name="${key}"]`)
        const inputContainer = input.closest('div')
        const clone = templateErrorMessage.content.cloneNode(true).querySelector('.error_message')
        clone.querySelector('.error_message_text').textContent = errors[key]
        inputContainer.append(clone)
        clone.classList.add('error_message-open')
    }
}

async function registrationFormInput(event) {
    event.preventDefault()
    const body = {}
    // console.log(event)
    const inputs = event.target.querySelectorAll('.login__input')
 
    console.log(inputs[0].value)
    inputs.forEach(input => {   
        let value = input.value.trim() 
        if (input.name === 'phone') {
            value = normalizePhone(value) 
            input.value = value
        }
        body[input.name] = value
    });
    console.log(body)
    const validationMessage = validation(body)
    openValidationMessage(validationMessage)
    console.log(validationMessage)
    if(Object.keys(validationMessage).length !== 0){
        return
        
    }else {
        const res = await api.register(body)
        console.log(res)
        if (res.status === 201) {
            // window.location.href = './login.html'
        }
        else if (res.status === 400){
            const response = await res.json()
            const inputContainer = button.closest('div')
            const clone = templateErrorMessage.content.cloneNode(true).querySelector('.error_message')
            clone.querySelector('.error_message_text').textContent = response.message
            inputContainer.append(clone)
            clone.classList.add('error_message-open')

            console.log(response)
        }
    }

}

// surnameForm.addEventListener('input', (event) => {
//     event.preventDefault()
//     const inputFormRegistration = event.target.value
//     console.log(`[${event.target.name} and ${inputFormRegistration}]`)
//     if (inputFormRegistration) {  
//         const body = event.target.name
//         const bodyName = validation(body)
//         console.log(body)
//         console.log(bodyName)
//         const validationMessage = validation(bodyName)
//         console.log(validationMessage)


//     }
    
// })


registrationForm.addEventListener('submit', registrationFormInput)


// phone.addEventListener('focus', () => phone.value === '' ? phone.value = '+7' : phone.value)
phone.addEventListener('focus', () => {
    if (phone.value === '') phone.value = '+7'
})
phone.addEventListener('input', (event) => {
    const input = event.target
    const cursorAtEnd = input.selectionStart === input.value.length

    const formatted = formatPhoneDisplay(input.value)

    // Не даём удалить код страны
    if (formatted === '+7' && input.value.replace(/\D/g, '').length === 0) {
        input.value = '+7'
        return
    }

    input.value = formatted

    // Курсор в конец, если пользователь печатал в конце
    if (cursorAtEnd) {
        input.setSelectionRange(formatted.length, formatted.length)
    }
})

// Запрет удаления префикса "+7"
phone.addEventListener('keydown', (event) => {
    if (event.key === 'Backspace' && phone.value.replace(/\D/g, '').length <= 1) {
        event.preventDefault()
        phone.value = '+7'
    }
})
