window.onload = function () {

    function setupToggle(inputId, toggleId) {
        const input = document.getElementById(inputId);
        const toggle = document.getElementById(toggleId);

        toggle.addEventListener("click", function () {
            const isPassword = input.type === "password";

            input.type = isPassword ? "text" : "password";

            toggle.classList.toggle("fa-eye");
            toggle.classList.toggle("fa-eye-slash");
        });
    }

    // Setup for each input field
    setupToggle("password", "togglePwd");
    setupToggle("confirmPassword", "togglePwd2");

    document.getElementById("resetForm").addEventListener("submit", newPasswordValidate);
};

function newPasswordValidate(e) {
  e.preventDefault();

  const myNewPassword = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const isPasswordTheSame = document.getElementById("output");

  if (confirmPassword !== myNewPassword) {
    isPasswordTheSame.innerHTML = 'Passwords do not match';
    isPasswordTheSame.style.color = 'red';
    document.getElementById("confirmPassword").style.border = '2px solid red';
    return;
  } else {
    isPasswordTheSame.innerHTML = 'Password successfully changed';
    isPasswordTheSame.style.color = 'green';
  }

  let lastUserMail = sessionStorage.getItem('lastUserForgotPasswordEmail');
  console.log(lastUserMail);

  let users = getRegisteredUser();
  const forgetPasswordUserIndex = users.findIndex((user) => user.email === lastUserMail);

  if (forgetPasswordUserIndex === -1) {
    console.log('cannot reset');
    return;
  }

  // Update password
  users[forgetPasswordUserIndex].password = myNewPassword;

  // Save updated user list back to localStorage
  localStorage.setItem("registeredUser", JSON.stringify(users));

  console.log("Password updated successfully");
  window.location.href = "../html/login.html";
}
