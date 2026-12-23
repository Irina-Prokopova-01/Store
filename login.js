const loginForma = document.querySelector('.login__form')
const formAutotisation = document.querySelector('.form_autorisation')
const formErrorMessageTemplate = document.querySelector('.template__error_message')


const dataLoginsPasswords = [
    {
        login: 'Irina',
        password: '123456'
    }
]

function validationLogin(body) {
    const {login, password} = body
    if (login === '') {
        return 'Заполните поле с логином'
    }
    if (login.length <= 3) {
        return 'Логин не может быть короче 3 символов'
    } 
    if (login.length > 20) {
        return 'Логин не может быть длиннее 20 символов'
    }
    return ''
}

function validationPassword(body) {
    const {login, password} = body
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
        const clone = formErrorMessageTemplate.content.cloneNode(true).querySelector('.error_message')
        const input = document.querySelector(`input[name="${key}"]`)
        const inputContainer = input.closest('div')
        clone.querySelector('.error_message_text').textContent = errors[key]
        inputContainer.append(clone)
        clone.classList.add('error_message-open')
    }
}



function loginFormInput(event){
    event.preventDefault()

    const errors = {login: '', password: ''}

    const body = {}
    const inputs = event.target.querySelectorAll('.login__input')
    inputs.forEach(input => {
        // console.log(input)
        body[input.name] = input.value
    });
    console.log(body)


    errors.login = validationLogin(body)
    errors.password = validationPassword(body)
    // console.log(body)
    // console.log(errors)

    openValidationMessageLoginPassword (errors)

    // if (body.messageLogin !== true) {
    //     openValidationMessageLoginPassword (body.messageLogin)
    // }

    // if (body.messagePassword !== true) {
    //     openValidationMessageLoginPassword (body.messagePassword)
    // }
    const isNotErrors = Object.entries(errors).every(err => err[1] === '')
    if (isNotErrors) {
            const userLogin = dataLoginsPasswords.find(data => data.login === body.login && data.password === body.password)

            if (!userLogin) {
                formAutotisation.classList.add('form_registration-open')
            
            }else {
                formAutotisation.classList.remove('form_registration-open');
            }

            if (userLogin) {
                return window.location.href = './index.html'
            }

}
    }




loginForma.addEventListener('submit', loginFormInput)