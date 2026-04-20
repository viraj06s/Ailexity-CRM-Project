document.getElementById('togglePassword').addEventListener('click', function() {
  const passwordInput = document.getElementById('password');
  const type = passwordInput.type === 'password' ? 'text' : 'password';
  passwordInput.type = type;
});

document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Login successful! (Demo only)');
}); 