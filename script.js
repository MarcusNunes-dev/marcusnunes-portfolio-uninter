/* Validação de Formulário de Contato */
document.getElementById('form-contato').addEventListener('submit'), function(e){
    e.preventDefault();


    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const status = document.getElementById('status-envio');
}

    // Regex para validar formato de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nome === "" || email === "" || mensagem === "") {
  exibirMensagem("Por favor, preencha todos os campos.", "erro");
  return;
}

if (!emailRegex.test(email)) {
  exibirMensagem("Por favor, insira um e-mail válido.", "erro");
  return;
}

function exibirMensagem(texto, tipo) {
  const status = document.getElementById('status-envio');
  status.textContent = texto;
  status.className = tipo;
}

function marcarErro(campo) {
    campo.classList.add('campo-erro');
    campo.addEventListener('input', () => {
    campo.classList.remove('campo-erro');
    }, { once: true });
}


    exibirMensagem("Por favor, preencha todos os campos.", "erro");
    exibirMensagem("Enviando...", "pendente");
    exibirMensagem("Mensagem enviada!", "sucesso");

    document.getElementById('form-contato').addEventListener('submit', function(e) {
    e.preventDefault();
    const form = e.target;

    // Simulação de envio com sucesso
    exibirMensagem("Enviando...", "orange");

    setTimeout(() => {
    exibirMensagem("Mensagem enviada! Entrarei em contato em breve.", "sucesso");
    form.reset();
    }, 1500);
});

function exibirMensagem(texto, cor) {
    const status = document.getElementById('status-envio');
    status.style.marginTop = "20px";
    status.style.color = cor;
    status.innerText = texto;
}

const navbar = document.querySelector('.nav-links');
const hamburguer = document.querySelector('.hamburguer');

hamburguer.addEventListener('click', () => {
  navbar.classList.toggle('aberto');
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const alvo = document.querySelector(this.getAttribute('href'));
    if (alvo) {
      alvo.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
