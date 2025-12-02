
const elementosAnimar = document.querySelectorAll('.animar');
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visivel');
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.2 });

elementosAnimar.forEach(elemento => observador.observe(elemento));

// Carrossel de imagens
const faixaCarrossel = document.querySelector('.faixa-carrossel');
const slidesCarrossel = document.querySelectorAll('.slide-carrossel');
const botaoAnterior = document.querySelector('.controle-anterior');
const botaoProximo = document.querySelector('.controle-proximo');
const indicadores = document.querySelectorAll('.indicador');
let indiceSlide = 0;
let intervaloCarrossel;

const atualizarCarrossel = () => {
  if (!faixaCarrossel) return;
  faixaCarrossel.style.transform = `translateX(-${indiceSlide * 100}%)`;
  indicadores.forEach((indicador, index) => {
    indicador.classList.toggle('ativo', index === indiceSlide);
  });
};

const avancarSlide = () => {
  indiceSlide = (indiceSlide + 1) % slidesCarrossel.length;
  atualizarCarrossel();
};

const voltarSlide = () => {
  indiceSlide = (indiceSlide - 1 + slidesCarrossel.length) % slidesCarrossel.length;
  atualizarCarrossel();
};

const iniciarAutoPlay = () => {
  intervaloCarrossel = setInterval(avancarSlide, 6000);
};

const reiniciarAutoPlay = () => {
  clearInterval(intervaloCarrossel);
  iniciarAutoPlay();
};

botaoProximo?.addEventListener('click', () => {
  avancarSlide();
  reiniciarAutoPlay();
});

botaoAnterior?.addEventListener('click', () => {
  voltarSlide();
  reiniciarAutoPlay();
});

indicadores.forEach((indicador, index) => {
  indicador.addEventListener('click', () => {
    indiceSlide = index;
    atualizarCarrossel();
    reiniciarAutoPlay();
  });
});

if (faixaCarrossel) {
  atualizarCarrossel();
  iniciarAutoPlay();
}

