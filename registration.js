const registrationForm = document.querySelector('.registration__form')


function registrationFormInput(event) {
    event.preventDefault()
    const body = {}
    console.log(event)
    const inputs = event.target.querySelectorAll('.login__input')
    inputs.forEach(input => {
        body[input.name] = input.value
    });
    console.log(body)
    window.location.href = './login.html'
}



registrationForm.addEventListener('submit', registrationFormInput)
