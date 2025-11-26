window.onload = function () {

    const passwordInput = document.getElementById("password");
    const togglePwd = document.getElementById("togglePwd");

    togglePwd.addEventListener("click", function () {
        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";

        togglePwd.classList.toggle("fa-eye");
        togglePwd.classList.toggle("fa-eye-slash");
    });
    document.getElementById("loginForm").addEventListener("submit", validate);
};

function validate(e) {
    e.preventDefault();
    
    let email = document.getElementById('email').value;
    let password = document.getElementById('password').value;
    const outputMessage = document.getElementById('outputMessage');

    const userLogin = getRegisteredUser().find((user) => user.email === email);
    console.log(userLogin);
    

    if (!userLogin) {
        // respond with invalid login details
        console.log("Email addresses do not match.");
        outputMessage.innerHTML = 'Email addresses do not match.';
        outputMessage.style.color = 'red';
       return;
    }

    if (userLogin.password !== password) {
        // respond with invalid login details
        outputMessage.innerHTML = 'password do not match.';
        outputMessage.style.color = 'red';
        return;
    }

    saveLoggedInUser(userLogin);
    window.location.href = "../html/dashboard.html";


    // loggedInUser = user;
}

