const vehicles = [
  {id:'ligeiro-1',category:'ligeiros',categoryLabel:'Ligeiro',name:'Sedan Familiar 1.8',year:'2019',fuel:'Gasolina',transmission:'Automático',km:'68 000 km',price:1280000,image:'./images/image-2.webp',alt:'Sedan compacto branco em pátio automóvel',description:'Um exemplo de sedan confortável para deslocações diárias e viagens em família.'},
  {id:'ligeiro-2',category:'ligeiros',categoryLabel:'Ligeiro',name:'Hatch Urbano 1.5',year:'2020',fuel:'Gasolina',transmission:'Manual',km:'54 000 km',price:990000,image:'./images/image-3.webp',alt:'Hatchback cinzento num pátio de viaturas',description:'Um exemplo compacto, fácil de conduzir na cidade e prático no dia a dia.'},
  {id:'ligeiro-3',category:'ligeiros',categoryLabel:'Ligeiro',name:'SUV Familiar 2.4 4x4',year:'2018',fuel:'Diesel',transmission:'Automático',km:'81 000 km',price:3450000,image:'./images/image-1.webp',alt:'SUV 4x4 escuro numa rua de Maputo',description:'Um exemplo de SUV com tracção 4x4, pensado para viagens e passeios em família.'},
  {id:'pesado-1',category:'pesados',categoryLabel:'Pesado',name:'Camião de Carga',year:'2017',fuel:'Diesel',transmission:'Manual',km:'126 000 km',price:4270000,image:'./images/image-4.webp',alt:'Camião branco de carga num pátio espaçoso',description:'Um exemplo de viatura de carga para operações comerciais e transporte de mercadoria.'},
  {id:'pesado-2',category:'pesados',categoryLabel:'Pesado',name:'Camião Basculante',year:'2016',fuel:'Diesel',transmission:'Manual',km:'149 000 km',price:4890000,image:'./images/image-4.webp',alt:'Camião de trabalho em ambiente de pátio',description:'Um exemplo de camião para serviços de construção, obras e transporte.'},
  {id:'pesado-3',category:'pesados',categoryLabel:'Pesado',name:'Carrinha de Caixa Longa',year:'2019',fuel:'Diesel',transmission:'Manual',km:'103 000 km',price:3180000,image:'./images/image-4.webp',alt:'Viatura de carga branca estacionada no pátio',description:'Um exemplo de carrinha de carga vocacionada para pequenas e médias empresas.'},
  {id:'publico-1',category:'publicos',categoryLabel:'Público',name:'Minibus 15 Lugares',year:'2019',fuel:'Diesel',transmission:'Manual',km:'92 000 km',price:2550000,image:'./images/image-5.webp',alt:'Minibus branco para transporte de passageiros',description:'Um exemplo de minibus para transporte de passageiros e percursos regulares.'},
  {id:'publico-2',category:'publicos',categoryLabel:'Público',name:'Mini-autocarro 25 Lugares',year:'2017',fuel:'Diesel',transmission:'Manual',km:'137 000 km',price:3980000,image:'./images/image-5.webp',alt:'Viatura de passageiros num pátio de venda',description:'Um exemplo de viatura de maior capacidade para operadores de transporte.'},
  {id:'publico-3',category:'publicos',categoryLabel:'Público',name:'Carrinha de Passageiros',year:'2020',fuel:'Diesel',transmission:'Manual',km:'73 000 km',price:2890000,image:'./images/image-5.webp',alt:'Carrinha de passageiros clara estacionada ao ar livre',description:'Um exemplo de carrinha versátil para serviços de transporte de pessoas.'}
];

const money = new Intl.NumberFormat('pt-MZ', {maximumFractionDigits:0});
const grid = document.querySelector('#vehicle-grid');
const message = document.querySelector('#results-message');
const searchInput = document.querySelector('#vehicle-search');
const tabs = [...document.querySelectorAll('.category-tab')];
const dialog = document.querySelector('#vehicle-dialog');
const dialogContent = document.querySelector('#dialog-content');
let activeCategory = document.body.dataset.category || 'todos';

function formatPrice(value) {
  return `${money.format(value)} <small>MT</small>`;
}

function filteredVehicles() {
  const query = (searchInput?.value || '').trim().toLocaleLowerCase('pt');
  return vehicles.filter((vehicle) => {
    const categoryMatch = activeCategory === 'todos' || vehicle.category === activeCategory;
    const textMatch = !query || `${vehicle.name} ${vehicle.categoryLabel} ${vehicle.year} ${vehicle.fuel} ${vehicle.transmission}`.toLocaleLowerCase('pt').includes(query);
    return categoryMatch && textMatch;
  });
}

function renderVehicles() {
  if (!grid || !message) return;
  const visible = filteredVehicles();
  message.textContent = `A mostrar ${visible.length} ${visible.length === 1 ? 'exemplo' : 'exemplos'} de viatura${visible.length === 1 ? '' : 's'}`;
  if (!visible.length) {
    grid.innerHTML = '<div class="empty-state"><strong>Não encontrámos essa viatura.</strong>Experimente outro termo ou escolha uma categoria diferente.</div>';
    return;
  }
  grid.innerHTML = visible.map((vehicle, index) => `
    <article class="vehicle-card" style="animation-delay:${Math.min(index * 45,180)}ms">
      <div class="vehicle-photo">
        <img src="${vehicle.image}" alt="${vehicle.alt}" loading="lazy" />
        <span class="vehicle-label">${vehicle.categoryLabel.toLocaleUpperCase('pt')}</span>
        <button class="vehicle-favourite" type="button" aria-label="Guardar ${vehicle.name}" aria-pressed="false" title="Guardar viatura">♡</button>
      </div>
      <div class="vehicle-info">
        <h3 class="vehicle-name">${vehicle.name}</h3>
        <div class="vehicle-specs"><span>${vehicle.year}</span><span>${vehicle.fuel}</span><span>${vehicle.transmission}</span></div>
        <div class="vehicle-card-bottom">
          <div><span class="vehicle-price-label">PREÇO DEMONSTRATIVO</span><span class="vehicle-price">${formatPrice(vehicle.price)}</span></div>
          <button class="details-button" type="button" data-details="${vehicle.id}" aria-label="Ver detalhes de ${vehicle.name}">Detalhes <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </article>`).join('');
}

function openDetails(vehicleId) {
  const vehicle = vehicles.find((item) => item.id === vehicleId);
  if (!vehicle || !dialog || !dialogContent) return;
  dialogContent.innerHTML = `
    <div class="dialog-photo"><img src="${vehicle.image}" alt="${vehicle.alt}" /></div>
    <div class="dialog-copy">
      <span class="dialog-category">${vehicle.categoryLabel.toLocaleUpperCase('pt')} · EXEMPLO DEMONSTRATIVO</span>
      <h3 id="dialog-title">${vehicle.name}</h3>
      <p>${vehicle.description}</p>
      <div class="dialog-price">${formatPrice(vehicle.price)}</div>
      <div class="dialog-specs"><span>${vehicle.year}</span><span>${vehicle.fuel}</span><span>${vehicle.transmission}</span><span>${vehicle.km}</span></div>
      <label for="payment-choice">Forma de pagamento preferida <span>(informativo)</span></label>
      <select id="payment-choice" name="payment-choice"><option>Dinheiro / cash</option><option>Cartão</option><option>mKesh</option><option>M-Pesa</option><option>e-Mola</option></select>
      <a class="button dialog-whatsapp" href="https://wa.me/258870000000?text=${encodeURIComponent(`Olá, Magaia Car Sale. Gostaria de confirmar disponibilidade e condições para ${vehicle.name}.`)}" target="_blank" rel="noreferrer">Consultar esta viatura <span aria-hidden="true">↗</span></a>
      <p class="dialog-notice">Os dados são demonstrativos. Nenhum pagamento é efectuado nesta página.</p>
    </div>`;
  dialog.showModal();
  const paymentChoice = dialogContent.querySelector('#payment-choice');
  const messageAnchor = dialogContent.querySelector('.dialog-whatsapp');
  paymentChoice.addEventListener('change', () => {
    const inquiry = `Olá, Magaia Car Sale. Gostaria de confirmar disponibilidade e condições para ${vehicle.name}. A minha preferência de pagamento é ${paymentChoice.value}.`;
    messageAnchor.href = `https://wa.me/258870000000?text=${encodeURIComponent(inquiry)}`;
  });
}

if (grid && message) {
  for (const tab of tabs) {
    const selected = tab.dataset.category === activeCategory;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-pressed', String(selected));
    tab.addEventListener('click', () => {
      activeCategory = tab.dataset.category;
      for (const item of tabs) {
        const active = item === tab;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      }
      renderVehicles();
    });
  }
  searchInput?.addEventListener('input', renderVehicles);
  searchInput?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      searchInput.value = '';
      renderVehicles();
      searchInput.blur();
    }
  });
  grid.addEventListener('click', (event) => {
    const detailsButton = event.target.closest('[data-details]');
    if (detailsButton) openDetails(detailsButton.dataset.details);
    const favouriteButton = event.target.closest('.vehicle-favourite');
    if (favouriteButton) {
      const saved = favouriteButton.getAttribute('aria-pressed') !== 'true';
      favouriteButton.setAttribute('aria-pressed', String(saved));
      favouriteButton.textContent = saved ? '♥' : '♡';
      favouriteButton.setAttribute('aria-label', saved ? 'Remover dos guardados' : 'Guardar viatura');
    }
  });
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && searchInput) {
      event.preventDefault();
      searchInput.focus();
    }
  });
  renderVehicles();
}

if (dialog) {
  document.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  mainNav?.classList.toggle('is-open', !isOpen);
});
mainNav?.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    mainNav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menu');
  }
});

document.querySelectorAll('#current-year').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
