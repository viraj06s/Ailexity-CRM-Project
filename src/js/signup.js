const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const strengthBar = document.getElementById('strengthBar');

// Show/hide password
if (togglePassword && passwordInput) {
  togglePassword.addEventListener('click', function() {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
  });
}

// Password strength indicator
if (passwordInput && strengthBar) {
  passwordInput.addEventListener('input', function() {
    const val = passwordInput.value;
    let strength = 0;
    if (val.length >= 8) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;
    strengthBar.style.background = ["#e0e0e0", "#ffb347", "#ffd700", "#4caf50"][strength];
    strengthBar.style.width = ["20px", "30px", "45px", "60px"][strength];
  });
} 