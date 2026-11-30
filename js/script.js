// ===== GISA BAR - JavaScript puro =====
// Espera o HTML carregar antes de mexer no DOM.
document.addEventListener('DOMContentLoaded', function () {

  // 1) Ano automático no rodapé
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // 2) Marca o link da página atual no menu
  const paginaAtual = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.menu a').forEach(function (link) {
    if (link.getAttribute('href') === paginaAtual) link.setAttribute('aria-current', 'page');
  });

  // 3) Menu responsivo (celular)
  const botaoMenu = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  function fecharMenu() {
    menu.classList.remove('aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.setAttribute('aria-label', 'Abrir menu de navegação');
  }
  botaoMenu.addEventListener('click', function () {
    const aberto = menu.classList.toggle('aberto'); // classList.toggle liga/desliga a classe
    botaoMenu.setAttribute('aria-expanded', aberto);
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
  });
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', fecharMenu);
  });
  document.addEventListener('click', function (evento) {
    if (!menu.contains(evento.target) && !botaoMenu.contains(evento.target)) fecharMenu();
  });
  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') fecharMenu();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024) fecharMenu();
  });

  // 4) Foto que não existe: remove a <img> e deixa o aviso de espaço reservado
  document.querySelectorAll('img[data-foto]').forEach(function (img) {
    img.addEventListener('error', function () { img.remove(); });
  });

  // 5) Carrossel
  const carrossel = document.querySelector('.carrossel');
  if (carrossel) {
    const slides = carrossel.querySelectorAll('.slide');
    const areaPontos = carrossel.querySelector('.pontos');
    const botaoPausa = carrossel.querySelector('.pausa');
    const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
    let atual = 0;
    let timer;
    let pausado = movimentoReduzido.matches;

    // cria um indicador (bolinha) para cada slide
    slides.forEach(function (_, i) {
      const p = document.createElement('button');
      p.className = 'ponto';
      p.setAttribute('aria-label', 'Ir para o slide ' + (i + 1));
      p.addEventListener('click', function () { mostrar(i); reiniciar(); });
      areaPontos.appendChild(p);
    });
    const pontos = areaPontos.querySelectorAll('.ponto');

    function mostrar(indice) {
      slides[atual].classList.remove('ativo');
      pontos[atual].classList.remove('ativo');
      atual = (indice + slides.length) % slides.length; // volta ao início/fim
      slides.forEach(function (slide, i) {
        const ativo = i === atual;
        slide.inert = !ativo;
        slide.setAttribute('aria-hidden', !ativo);
      });
      slides[atual].classList.add('ativo');
      pontos[atual].classList.add('ativo');
    }
    function atualizarPausa() {
      botaoPausa.setAttribute('aria-pressed', pausado);
      botaoPausa.setAttribute('aria-label', pausado ? 'Reproduzir carrossel' : 'Pausar carrossel');
      botaoPausa.textContent = pausado ? 'Reproduzir' : 'Pausar';
    }
    function reiniciar() {
      clearInterval(timer);
      if (!pausado) timer = setInterval(function () { mostrar(atual + 1); }, 5000);
    }

    carrossel.querySelector('.prox').addEventListener('click', function () { mostrar(atual + 1); reiniciar(); });
    carrossel.querySelector('.ant').addEventListener('click', function () { mostrar(atual - 1); reiniciar(); });
    botaoPausa.addEventListener('click', function () {
      pausado = !pausado;
      atualizarPausa();
      reiniciar();
    });
    mostrar(0);
    atualizarPausa();
    reiniciar();
  }

  // 6) Filtros do cardápio
  const filtros = document.querySelectorAll('.filtro');
  const itens = document.querySelectorAll('.item');
  filtros.forEach(function (botao) {
    botao.addEventListener('click', function () {
      const categoria = botao.dataset.filtro; // lê data-filtro
      filtros.forEach(function (b) { b.classList.remove('ativo'); });
      botao.classList.add('ativo');
      itens.forEach(function (item) {
        const mostrar = categoria === 'todos' || item.dataset.cat === categoria;
        item.classList.toggle('oculto', !mostrar);
      });
    });
  });

  // Abre a categoria vinda do link (ex.: cardapio.html#petiscos)
  const alvo = document.querySelector('.filtro[data-filtro="' + location.hash.slice(1) + '"]');
  if (alvo) alvo.click();

  // 7) Formulário com validação
  const form = document.getElementById('form-contato');
  if (form) {
    const retorno = document.getElementById('retorno');
    form.addEventListener('submit', function (evento) {
      evento.preventDefault(); // impede o envio padrão da página
      let valido = true;
      const regras = {
        nome: function (v) { return v.trim().length >= 3 ? '' : 'Digite seu nome (mínimo 3 letras).'; },
        email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Digite um e-mail válido, como nome@exemplo.com.'; },
        mensagem: function (v) { return v.trim().length >= 10 ? '' : 'Escreva uma mensagem com pelo menos 10 caracteres.'; }
      };
      Object.keys(regras).forEach(function (campo) {
        const input = form.elements[campo];
        const msg = regras[campo](input.value);
        form.querySelector('[data-erro="' + campo + '"]').textContent = msg;
        input.classList.toggle('invalido', msg !== '');
        if (msg) valido = false;
      });
      retorno.textContent = valido
        ? 'Mensagem enviada! (simulação: este projeto não tem servidor de e-mail)'
        : 'Corrija os campos destacados.';
      if (valido) form.reset();
    });
  }
});
