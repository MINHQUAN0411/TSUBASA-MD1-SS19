let loginForm = document.getElementById("loginForm");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let togglePassword = document.getElementById("togglePassword");
let remember = document.getElementById("remember");

togglePassword.addEventListener("click", function() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
});

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let email = emailInput.value.trim();
    let password = passwordInput.value;

    if (email === "" || password === "") {
        alert("Vui lòng nhập đầy đủ Email và Password!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(function(item) {
        return item.email === email && item.password === password;
    });

    if (user) {
        if (remember.checked) {
            let loginInfo = {
                email: email,
                expiresAt: Date.now() + 24 * 60 * 60 * 1000
            };

            localStorage.setItem("loginInfo", JSON.stringify(loginInfo));
        } else {
            localStorage.removeItem("loginInfo");
        }

        alert("Đăng nhập thành công!");

        window.location.href = "home.html";

    } else {
        alert("Email hoặc Password không chính xác!");
    }
});
