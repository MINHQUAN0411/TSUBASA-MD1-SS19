// Lấy form từ HTML
let registerForm = document.getElementById("registerForm");

// Lắng nghe sự kiện submit
registerForm.addEventListener("submit", function(event) {

    // Ngăn trang web tải lại
    event.preventDefault();

    // Lấy dữ liệu người dùng nhập
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    // Kiểm tra email và password
    if (email.trim() === "" || password === "") {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    // Kiểm tra xác nhận mật khẩu
    if (password !== confirmPassword) {
        alert("Mật khẩu xác nhận không khớp!");
        return;
    }

    // Lấy danh sách tài khoản từ LocalStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Kiểm tra email đã tồn tại
    let existingUser = users.find(function(user) {
        return user.email === email.trim();
    });

    if (existingUser) {
        alert("Email đã tồn tại!");
        return;
    }

    // Tạo tài khoản mới
    let newUser = {
        email: email.trim(),
        password: password
    };

    // Thêm tài khoản vào danh sách
    users.push(newUser);

    // Lưu danh sách vào LocalStorage
    localStorage.setItem("users", JSON.stringify(users));

    alert("Đăng ký thành công!");

    // Xóa nội dung form
    registerForm.reset();
});
