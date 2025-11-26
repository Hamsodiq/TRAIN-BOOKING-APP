// Toggle Password Function
function setupPasswordToggle(inputId, iconId) {
  const input = document.getElementById(inputId);
  const icon = document.getElementById(iconId);

  icon.addEventListener("click", () => {
    const show = input.type === "password";
    input.type = show ? "text" : "password";

    icon.classList.toggle("fa-eye");
    icon.classList.toggle("fa-eye-slash");
  });
}

// Form + Checkbox Logic
document.addEventListener("DOMContentLoaded", () => {

  setupPasswordToggle("password", "togglePwd");
  setupPasswordToggle("confirmPassword", "togglePwd2");

  const agree = document.getElementById("agree");
  const signupBtn = document.getElementById("signupBtn");

  // Checkbox enables or disables button
  agree.addEventListener("change", () => {
    signupBtn.disabled = !agree.checked;
  });

  document.getElementById("signupForm").addEventListener("submit", validate);
});


function validate(e) {
    e.preventDefault();

    const firstName = document.getElementById("fname").value;
    let lastName = document.getElementById("lname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let outputMessage = document.getElementById("outputMessage");
    

    const userEmailCheck = getRegisteredUser().find((user) => user.email === email);
    // const citizenMobileCheck = getCitizenUser().find((citizen) => citizen.mobile === mobile);
    if(userEmailCheck){
        outputMessage.style.color = "red";
        outputMessage.textContent = "Email already Registered";
        return;
    }  
    
    if (password !== confirmPassword) {
        outputMessage.style.color = "red";
        outputMessage.textContent = "⚠ Passwords do not match.";
        return;
    }  if (password.length < 8) {
        outputMessage.style.color = "red";
        outputMessage.textContent = "⚠ Password must be at least 8 characters.";
        return;
    } else{
        outputMessage.style.color = "green";
        outputMessage.textContent = "Registration Sucessful";
        window.location.href = "../html/login.html";
    }
    
    let registeredUser = new User(firstName, lastName, email, password, confirmPassword);
    console.log(registeredUser);
    saveRegisteredUser(registeredUser);
    document.getElementById("signupForm").reset();
}
