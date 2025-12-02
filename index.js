// THEME TOGGLE & NAVBAR ELEMENTS
const btn = document.getElementById("toggleTheme");
const logoutBtn = document.getElementById("logoutBtn");
const homePage = document.getElementById("homePage");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const forgotForm = document.getElementById("forgotForm");
const welcomeMessage = document.getElementById("welcomeMessage");

btn.onclick = () => {
    document.body.classList.toggle("dark-mode");
    document.body.classList.toggle("light-mode");
    btn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
};

// PASSWORD SHOW/HIDE
function togglePassword(eye, id) {
    let input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
        eye.textContent = "🚫👁️";
    } else {
        input.type = "password";
        eye.textContent = "👁️";
    }
}

/* ------------------------ REGULAR EXPRESSIONS ------------------------ */
const nameRule = /^[a-zA-Z]{6,}$/; 
const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
const phoneRule = /^[6-9]\d{9}$/; 
const strongRule = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/; 

/* ------------------------ LIVE VALIDATIONS (UNCHANGED) ------------------------ */
// ... (Your live validation code remains here, omitted for brevity) ...

loginUsername.addEventListener("input", () => {
    if (!nameRule.test(loginUsername.value)) {
        loginUserError.textContent = "Username must be at least 6 letters.";
    } else {
        loginUserError.textContent = "";
    }
});

loginPassword.addEventListener("input", () => {
    if (loginPassword.value.length === 0) {
        loginPassError.textContent = "";
    }
    else if (!strongRule.test(loginPassword.value)) {
        loginPassError.textContent = "Invalid format."; 
    } else {
        loginPassError.textContent = "";
    }
});

signupUsername.addEventListener("input", () => {
    if (!nameRule.test(signupUsername.value)) {
        signupUserError.textContent = "Username must be at least 6 letters.";
    } else {
        signupUserError.textContent = "";
    }
});

signupEmail.addEventListener("input", () => {
    signupEmailError.textContent = emailRule.test(signupEmail.value)
        ? "" : "Enter a valid email address.";
});

signupPhone.addEventListener("input", () => {
    let num = signupPhone.value.replace(/\D/g, "");
    
    if (num.length > 5) {
        num = num.slice(0,5) + "-" + num.slice(5,10);
    }
    signupPhone.value = num;

    const unformattedPhone = num.replace(/-/g, "");
    if (unformattedPhone.length > 0 && unformattedPhone.length < 10) {
        signupPhoneError.textContent = "Phone must be 10 digits.";
    } else if (unformattedPhone.length === 10) {
        signupPhoneError.textContent = phoneRule.test(unformattedPhone)
            ? "" : "Phone must start with 6, 7, 8, or 9.";
    } else {
         signupPhoneError.textContent = "";
    }
});

signupPassword.addEventListener("input", ()=> {
    let val = signupPassword.value;
    let meter = document.getElementById("meterFill");
    let error = document.getElementById("signupPassError"); 

    if (val.length < 6) {
        meter.style.width = "25%"; meter.style.background = "red";
    }
    else if (!strongRule.test(val)) {
        meter.style.width = "75%"; meter.style.background = "gold";
    }
    else {
        meter.style.width = "100%"; meter.style.background = "green";
    }

    if (val.length === 0) {
        error.textContent = "";
    } else if (!strongRule.test(val)) {
        error.textContent = "Password must be min 6 chars, with an uppercase, a digit, and a symbol.";
    } else {
        error.textContent = "";
    }
});

forgotEmail.addEventListener("input", () => {
    forgotEmailError.textContent = emailRule.test(forgotEmail.value)
        ? "" : "Enter a valid email address.";
});


/* ------------------------ FORM SWITCHING (UPDATED) ------------------------ */

function showSignup() {
    loginForm.style.display = "none";
    forgotForm.style.display = "none";
    homePage.style.display = "none"; // Ensure home is hidden
    signupForm.style.display = "block";
}

function showLogin() {
    signupForm.style.display = "none";
    forgotForm.style.display = "none";
    homePage.style.display = "none"; // Ensure home is hidden
    loginForm.style.display = "block";
    
    // Show theme toggle, hide logout button
    btn.style.display = 'block';
    logoutBtn.style.display = 'none';
}

function showForgot() {
    loginForm.style.display = "none";
    signupForm.style.display = "none";
    homePage.style.display = "none"; // Ensure home is hidden
    forgotForm.style.display = "block";
}

// NEW FUNCTION: Show Homepage
function showHome(username) {
    loginForm.style.display = "none";
    signupForm.style.display = "none";
    forgotForm.style.display = "none";
    homePage.style.display = "flex"; // Use flex/block for homepage
    
    // Update Navbar: Hide theme toggle, show logout button
    btn.style.display = 'none';
    logoutBtn.style.display = 'block';

    // Set welcome message
    welcomeMessage.textContent = `Welcome, ${username} to the Enquero Portal!`;
}


/* ------------------------ FORM SUBMISSION ------------------------ */

// LOGIN (UPDATED: Calls showHome on success)
function login() {
    loginUserError.textContent = "";
    loginPassError.textContent = "";

    let isValid = true;
    let username = loginUsername.value;
    let password = loginPassword.value;

    if (!nameRule.test(username)) {
        loginUserError.textContent = "Username must be at least 6 letters.";
        isValid = false;
    }
    
    if (!strongRule.test(password)) {
        loginPassError.textContent = "Invalid format."; 
        isValid = false;
    }
    
    if (isValid) {
        const storedData = localStorage.getItem(username);
        
        if (!storedData) {
            loginUserError.textContent = "Username not found.";
            return;
        }

        const user = JSON.parse(storedData);

        if (user.password !== password) {
            loginPassError.textContent = "Incorrect password.";
            return;
        }

        // Successfully logged in
        alert(`Login Successful for ${user.username}! Redirecting to homepage.`);
        
        // **ACTION: Show the homepage and pass the username**
        showHome(user.username);
    }
}

// SIGNUP (Saves new user data to Local Storage)
function signup() {
    // ... (Validation and storage logic remains the same) ...
    signupUserError.textContent = "";
    signupEmailError.textContent = "";
    signupPhoneError.textContent = "";
    signupPassError.textContent = "";

    let isValid = true;

    const username = signupUsername.value;
    const email = signupEmail.value;
    const unformattedPhone = signupPhone.value.replace(/\D/g,"");
    const password = signupPassword.value;

    if (!nameRule.test(username)) {
        signupUserError.textContent = "Username must be at least 6 letters.";
        isValid = false;
    }

    if (!emailRule.test(email)) {
        signupEmailError.textContent = "Invalid email address.";
        isValid = false;
    }

    if (!phoneRule.test(unformattedPhone)) {
        signupPhoneError.textContent = "Phone must be 10 digits and start with 6, 7, 8, or 9.";
        isValid = false;
    }
    
    if (!strongRule.test(password)) {
        signupPassError.textContent = "Password must be min 6 chars, with an uppercase, a digit, and a symbol.";
        isValid = false;
    }

    if (localStorage.getItem(username)) {
        signupUserError.textContent = "This username is already taken.";
        isValid = false;
    }


    if (isValid) {
        const userData = {
            username: username,
            email: email,
            phone: unformattedPhone,
            password: password
        };
        
        localStorage.setItem(username, JSON.stringify(userData));

        alert("Signup Successful! Account Created.");
        showLogin();
    }
}

// FORGOT PASSWORD
function sendResetLink() {
    forgotEmailError.textContent = "";
    let email = forgotEmail.value;

    if (!emailRule.test(email)) {
        forgotEmailError.textContent = "Enter a valid email address.";
        return;
    }
    
    alert(`Password reset link request submitted for ${email}!`);
    showLogin();
}

// NEW FUNCTION: Logout
function logout() {
    // Optional: Clear any session data if you were using it.
    alert("You have been logged out.");
    showLogin(); // Redirect back to the login page
}