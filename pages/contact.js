window.onload = () => {
    if (localStorage.email) {
        document.getElementById('email').value = localStorage.getItem('email');
    }
}

function resetPreferences() {
    if (localStorage.email) {
        localStorage.removeItem('email');
        document.getElementById('email').value = '';
    }
}

function savePreferences() {
    let mail = document.getElementById('email').value;
    if (mail && !localStorage.email) {
        console.log(mail);
        localStorage.setItem('email', mail);
    }
}
