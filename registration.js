
const registrationForm = document.querySelector('.registration__form')
const phone = document.querySelector(`input[name="phone"]`)
const surnameForm = document.querySelector(`input[name="surname"]`)
const nameForm = document.querySelector(`input[name="name"]`)
const templateErrorMessage = document.querySelector('.template__error_message')
const errorMessage = document.querySelector('.error_message')

const validationBody = {
        name: {regExp: /^[A-Za-zА-Яа-я]+$/, message: 'Ошибка валидации: Имя'},
        surname: {regExp: /^[A-Za-zА-Яа-я]+$/, message: 'Ошибка валидации: Фамилия'},
        email: {regExp: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: 'Ошибка валидации: Email'},
        phone: {regExp: /^\+7\d{10}$/, message: 'Ошибка валидации: Номера телефона'},
        password: {regExp: /^(?=.*[A-Za-zА-Яа-я])(?=.*\d)\S{8,64}$/, message: 'Ошибка валидации: Пароль должен содержать есть хотя бы одну букву (лат. или рус.), хотя бы одну цифру и быть не менее 8 символов'},
    
}

function normalizePhone(value) {
    const digits = value.replace(/\D/g, '')
    if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
        return '+7' + digits.slice(1)
    }
    return '+' + digits
}

const phoneRegExp = /^\+7\d{10}$/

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



function registrationFormInput(event) {
    event.preventDefault()
    const body = {}
    // console.log(event)
    const inputs = event.target.querySelectorAll('.login__input')
    inputs.forEach(input => {     
        let value = input.value.trim() 
        if (input.name === 'phone') {
            value = normalizePhone(value) 
        }
        body[input.name] = value
    });
    // console.log(body)
    const validationMessage = validation(body)
    console.log(validationMessage)
    if(Object.keys(validationMessage).length !== 0){
        openValidationMessage(validationMessage)
        
    }else {
        window.location.href = './login.html'
    }
}


registrationForm.addEventListener('submit', registrationFormInput)


phone.addEventListener('focus', () => phone.value === '' ? phone.value = '+7' : phone.value)