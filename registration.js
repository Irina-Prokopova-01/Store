
const registrationForm = document.querySelector('.registration__form')
const errorMessage = document.querySelector('.error_message')
const phone = document.querySelector(`input[name="phone"]`)

const validationBody = {
    name: {regExp: /^[A-Za-zА-Яа-я]*$/, message: 'Ошибка валидации: Имя'}
    
}

function validation(body) {
    for (let name in validationBody) {
        const regExp = validationBody[name].regExp
        const message = validationBody[name].message
        const isValidity = regExp.test(body[name])
        if(!isValidity) return {message, name}
    }
    return 
}

function openValidationMessage(options) {
    const {name, message} = options
    const input = document.querySelector(`input[name="${name}"`)
    const inputContainer = input.closest('div')
    inputContainer.append(errorMessage)
    errorMessage.classList.add('error_message-open')
}



function registrationFormInput(event) {
    event.preventDefault()
    const body = {}
    console.log(event)
    const inputs = event.target.querySelectorAll('.login__input')
    inputs.forEach(input => {
        body[input.name] = input.value
    });
    console.log(body)
    const validationMessage = validation(body)
    if(validationMessage){
        openValidationMessage(validationMessage)
    }else {
        window.location.href = './login.html'
    }
}

// function addNomberCountry() {
//     if()
// }



registrationForm.addEventListener('submit', registrationFormInput)


phone.addEventListener('focus', () => phone.value = '+7')