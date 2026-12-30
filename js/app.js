
const form = document.querySelector('form');
if (form){
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const nameInput = document.querySelector('#name').value.trim();
        const emailInput = document.querySelector('#email').value.trim();
        const message = document.querySelector('#form-message')
        if (nameInput === '' || emailInput === '') {
            message.textContent = 'Please fill out your name and email.';

        } else if (!emailInput.includes('@')) {
            message.textContent = 'Please enter a valid email address.';

        } else {
            message.textContent = 'Thank you! You have been added to our mailing list!';
        }


    });
}
const button = document.getElementById("dropdown-button");

const menu = document.getElementById("dropdown-menu");

if (button && menu) {
    button.addEventListener("click", function() {
        menu.classList.toggle("show");
    });
}

