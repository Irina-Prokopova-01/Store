const loginForma = document.querySelector('.login__form')
const formRegistration = document.querySelector('.form_registration')


const dataLoginsPasswords = [
    {
        login: 'Irina',
        password: '123456'
    },
    {
        login: 'Anna',
        password: '123456'
    }

]

function loginFormInput(event){
    event.preventDefault()
    const body = {}
    const inputs = event.target.querySelectorAll('.login__input')
    inputs.forEach(input => {
        body[input.name] = input.value
    });
    console.log(body)

    const userLogin = dataLoginsPasswords.find(data => data.login === body.login && data.password === body.password)

    if (!userLogin) {
        formRegistration.classList.add('form_registration-open')
        // formRegistration.classList.remove('form_registration-open');
    }

    if (userLogin) {
        return window.location.href = './index.html'
    }

}

loginForma.addEventListener('submit', loginFormInput)