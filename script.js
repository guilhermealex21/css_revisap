document.addEventListener('DOMContentLoaded', () => {

  const ctaButton = document.querySelector('.cta-button');
  const mainTitle = document.querySelector('#home h1');

  if (ctaButton && mainTitle) {
    ctaButton.addEventListener('click', () => {
      mainTitle.textContent = 'Os galaticos!';
      mainTitle.style.color = '#efb810';
      ctaButton.style.backgroundColor = '#28a745';
      ctaButton.style.color = '#fff';
      const span = ctaButton.querySelector('span');
      if (span) span.textContent = 'Vamos lá!';
    });
  }

  function bindViewMoreButtons(root = document) {
    const viewButtons = root.querySelectorAll('.btnVerMais');
    viewButtons.forEach(button => {
      if (button._bound) return;
      button.addEventListener('click', (e) => {
        e.stopPropagation();
        const product = button.closest('.product');
        const model = product ? product.dataset.model : undefined;
  let name = '';
  if (model === 'vini') name = 'Vini Jr';
  else if (model === 'mbappe') name = 'K. Mbappé';
  else if (model === 'bellingham') name = 'J. Bellingham';
  else if (model === 'valverde') name = 'F. Valverde';
  else if (model === 'guler') name = 'A. Güler';
  else if (model === 'rodrygo') name = 'Rodrygo';
  else name = product ? (product.querySelector('p') ? product.querySelector('p').textContent.trim() : 'Produto') : 'Produto';
  // Mostrar modal ao invés de alert
  const modal = document.getElementById('player-modal');
  const title = modal.querySelector('#modal-title');
  const body = modal.querySelector('#modal-body');
  title.textContent = name;
  // preencher corpo com descrição se houver
  const descEl = product ? product.querySelector('.product-desc') : null;
  body.textContent = descEl ? descEl.textContent : `Mais informações sobre ${name}.`;
  modal.setAttribute('aria-hidden','false');

  // focar no modal para acessibilidade
  modal.querySelector('.modal-content').focus();
      });
      button._bound = true;
    });
  }

  bindViewMoreButtons(document);

  const addBtn = document.getElementById('add-product');
  const productsContainer = document.querySelector('.products');

  function createProductCard({ title = 'Novo Jogador', img = 'img/card1.png', desc = '' } = {}) {
    const card = document.createElement('div');
    card.className = 'product new-card';

    const p = document.createElement('p');
    p.textContent = title;

    const image = document.createElement('img');
    image.src = img;
    image.alt = title;

  const btn = document.createElement('button');
  btn.className = 'btnVerMais';
  btn.textContent = 'Ver Mais';

    if (desc) {
      const d = document.createElement('p');
      d.className = 'product-desc';
      d.textContent = desc;
      card.appendChild(d);
    }

    card.appendChild(p);
    card.appendChild(image);
    card.appendChild(btn);

    return card;
  }

  if (addBtn && productsContainer) {
    addBtn.addEventListener('click', () => {
      const index = productsContainer.querySelectorAll('.product').length + 1;
      const newCard = createProductCard({
        title: `Jogador ${index}`,
        img: 'img/card1.png',
        desc: 'Descrição do novo jogador.'
      });

      productsContainer.appendChild(newCard);
      newCard.offsetWidth;
      newCard.classList.add('enter');

    
    
  const models = ['vini','mbappe','bellingham','valverde','guler','rodrygo'];
  const assigned = models[(index - 1) % models.length];
  newCard.dataset.model = assigned;
  bindViewMoreButtons(newCard);
    });
  }

});

// Handlers para o modal (fechar por overlay, botão ou ESC)
function closeModal(modal){
  if(!modal) return;
  modal.setAttribute('aria-hidden','true');
}

document.addEventListener('click', function(e){
  const modal = document.getElementById('player-modal');
  if(!modal) return;
  if(e.target && e.target.dataset && e.target.dataset.close === 'true'){
    closeModal(modal);
  }
  if(e.target && e.target.classList && e.target.classList.contains('modal-close')){
    closeModal(modal);
  }
});

document.addEventListener('keydown', function(e){
  if(e.key === 'Escape'){
    const modal = document.getElementById('player-modal');
    if(modal && modal.getAttribute('aria-hidden') === 'false') closeModal(modal);
  }
});