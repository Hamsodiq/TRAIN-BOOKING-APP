window.onload = function () {

  document.getElementById("reset-form").addEventListener("submit", function (event) {
    event.preventDefault(); // <--- STOP FORM FROM RELOADING

    const email = document.getElementById("email").value;
    const user = getRegisteredUser().find((user) => user.email == email);
    const outputMessage = document.getElementById('outputMessage');

    if (!user) {
      console.log('Email not valid');
      outputMessage.innerHTML = 'Email Not Valid';
      outputMessage.style.color = 'red';
      outputMessage.style.border = '2px solid red';
      return;
    } 
    else {
      console.log('Email is valid');
      outputMessage.innerHTML = 'Email is Valid';
      outputMessage.style.color = 'green';
      outputMessage.style.border = '1px solid #A2A6B0';

      // Redirect only after success
      window.location.href = "../html/emailverification.html";
      sessionStorage.setItem('lastUserForgotPasswordEmail', email);
    }
  });
};
