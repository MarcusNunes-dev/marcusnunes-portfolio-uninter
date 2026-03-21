// =============================================
// MENU HAMBÚRGUER (MOBILE)
// =============================================
const hamburguer = document.getElementById('hamburguer');
const navLinks   = document.getElementById('nav-links');

hamburguer.addEventListener('click', () => {
  const estaAberto = navLinks.classList.toggle('aberto');
  hamburguer.classList.toggle('aberto');
  hamburguer.setAttribute('aria-expanded', estaAberto);
});

// Fecha o menu ao clicar em qualquer link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('aberto');
    hamburguer.classList.remove('aberto');
    hamburguer.setAttribute('aria-expanded', false);
  });
});


// =============================================
// SCROLL SUAVE (FALLBACK PARA BROWSERS ANTIGOS)
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const alvo = document.querySelector(this.getAttribute('href'));
    if (alvo) {
      e.preventDefault();
      alvo.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


// =============================================
// FORMULÁRIO DE CONTATO
// =============================================
const form = document.getElementById('form-contato');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const campoNome     = document.getElementById('nome');
  const campoEmail    = document.getElementById('email');
  const campoMensagem = document.getElementById('mensagem');

  const nome     = campoNome.value.trim();
  const email    = campoEmail.value.trim();
  const mensagem = campoMensagem.value.trim();

  // Regex para validar formato de e-mail
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // 1. Valida campos vazios
  if (nome === '' || email === '' || mensagem === '') {
    exibirMensagem('Por favor, preencha todos os campos.', 'erro');
    if (nome === '')     marcarErro(campoNome);
    if (email === '')    marcarErro(campoEmail);
    if (mensagem === '') marcarErro(campoMensagem);
    return;
  }

  // 2. Valida formato do e-mail
  if (!emailRegex.test(email)) {
    exibirMensagem('Por favor, insira um e-mail válido.', 'erro');
    marcarErro(campoEmail);
    return;
  }

  // 3. Simulação de envio
  exibirMensagem('Enviando...', 'pendente');

  setTimeout(() => {
    exibirMensagem('Mensagem enviada com sucesso! Entrarei em contato em breve.', 'sucesso');
    form.reset();
  }, 1500);
});


// Exibe mensagem de status usando classes CSS (sem cores inline)
function exibirMensagem(texto, tipo) {
  const status = document.getElementById('status-envio');
  status.textContent = texto;
  status.className = tipo; // aplica a classe: 'erro', 'pendente' ou 'sucesso'
}

// Marca visualmente um campo com erro e remove ao digitar
function marcarErro(campo) {
  campo.classList.add('campo-erro');
  campo.addEventListener('input', () => {
    campo.classList.remove('campo-erro');
  }, { once: true }); // { once: true } remove o listener automaticamente após disparar
}

// =============================================
// TOGGLE DE IMAGEM DOS PROJETOS
// =============================================
document.querySelectorAll('.btn-preview').forEach(botao => {
  botao.addEventListener('click', function () {
    const imagem = this.closest('.project-card').querySelector('.project-preview');
    const estaVisivel = imagem.classList.toggle('visivel');

    this.textContent = estaVisivel
      ? 'Ocultar imagem do projeto'
      : 'Visualizar imagem do projeto';
  });
});