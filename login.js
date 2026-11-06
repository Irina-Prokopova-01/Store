const loginForma = document.querySelector('.login__form')
const formRegistration = document.querySelector('.form_registration_info')
const formRegistrationResetPassword = document.querySelector('.form_registration_reset_password')


const dataLoginsPasswords = [
    {
        login: 'Irina',
        password: '123456'
    },
    {
        login: 'Andrey',
        password: '654321'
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

    const userLogin = dataLoginsPasswords.find(data => data.login === body.login)

    if (!userLogin) {
        formRegistration.classList.add('form_registration-open')
        formRegistrationResetPassword.classList.remove('form_registration-open');
    }

    if (userLogin && userLogin.password !== body.password) {
        formRegistration.classList.remove('form_registration-open')
        formRegistrationResetPassword.classList.add('form_registration-open');
        return;
    }

    if (userLogin && userLogin.password === body.password) {
        return window.location.href = './index.html'
    }


    // if (userPassword && userLogin) {
    //     return window.location.href = './index.html'
    //     if(userLogin) {
    //         return formRegistrationResetPassword.classList.add('form_registration-open')
    //     } else {
    //         // formRegistrationResetPassword.classList.remove('form_registration-open')
    //         formRegistration.classList.add('form_registration-open')
    //         // return window.location.href = './registration.html'
    //     }
    // }
}

loginForma.addEventListener('submit', loginFormInput)