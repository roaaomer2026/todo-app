document.addEventListener('DOMContentLoaded', function() {
    const loginLink = document.querySelector('a[href="home.html"]');
    
    if (loginLink) {
        loginLink.addEventListener('click', function(event) {
            const usernameInput = document.getElementById('username').value;
            const passwordInput = document.getElementById('password').value;

            if (usernameInput.trim() === "" || passwordInput.trim() === "") {
                event.preventDefault();
                alert('الرجاء إدخال اسم المستخدم وكلمة المرور أولاً!');
            }
        });
    }
});
