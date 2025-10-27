function gravarUsuario(event) {
  event.preventDefault();

  // Obtém nome e senha do localStorage
  let nome = localStorage.getItem('nome');
  let pass = localStorage.getItem('senha');

  // Seleciona os campos de usuário e senha
  var usuario = document.getElementById('name');
  var senha = document.getElementById('password');

  // Verifica se os dados estão corretos
  if (nome === usuario.value && pass === senha.value) {
      alert('Usuário logado com sucesso');
      window.location = "index.html";
  } else {
      alert("Dados incorretos");
  }
}

// Seleciona todos os radio buttons e o container do texto
const generoRadios = document.querySelectorAll('input[name="genero"]');
const outroGeneroContainer = document.getElementById('outroGeneroContainer');

// Adiciona um evento de mudança a cada radio button
generoRadios.forEach(radio => {
  radio.addEventListener('change', function() {
      // Verifica se o radio "Outro" foi selecionado
      if (this.value === 'outro') {
          outroGeneroContainer.style.display = 'block'; // Mostra o campo de texto
      } else {
          outroGeneroContainer.style.display = 'none'; // Oculta o campo de texto
      }
  });
});

// Script para alternar a visibilidade da senha e o ícone de olho 
document.getElementById('togglePassword').addEventListener('click', function() {
  const passwordInput = document.getElementById('password');
  const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
  passwordInput.setAttribute('type', type);
  this.classList.toggle('fa-eye');
  this.classList.toggle('fa-eye-slash');
});

// Evento para o ícone de olho do campo "Confirme a Senha"
document.getElementById('toggleConfirmPassword').addEventListener('click', function() {
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
  confirmPasswordInput.setAttribute('type', type);
  this.classList.toggle('fa-eye');
  this.classList.toggle('fa-eye-slash');
});

// Adicione o evento de submit ao formulário
document.getElementById('cadastro_formulario').addEventListener('submit', gravarUsuario);