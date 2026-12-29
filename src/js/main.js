import { guitars } from "./data/data.js";

const guitarElectricContainer = document.getElementById('electric-container');
const guitarAcousticContainer = document.getElementById('acoustic-container');

const renderElectricContent = () => {
  const electric = guitars.filter((items) => {
    return items.type === 'Elektrik';
  });

  electric.forEach((items) => {
    const artcEl = document.createElement('article');
    artcEl.className = 
    "flex min-w-0 flex-col gap-3 rounded-lg border border-[#44383B] bg-[#1D191B] p-5";

    const imageEl = document.createElement('img');
    imageEl.src = `${items.images}`
    imageEl.className = 
    "order-first h-56 w-full rounded-md bg-white object-contain p-3 sm:h-64";

    const nameEl = document.createElement('h2');
    nameEl.textContent = `${items.name}`;
    nameEl.className = 
    "font-['Barlow_Condensed',sans-serif] text-2xl leading-tight font-bold break-words text-[#F7F1ED]";

    const priceEl = document.createElement('h3');
    priceEl.textContent = `Rp ${items.price.toLocaleString('id-ID')}`;
    priceEl.className = 
    "mt-auto font-['Manrope',sans-serif] text-sm font-bold tabular-nums text-[#FF5149]";

    artcEl.append(nameEl, priceEl, imageEl);
    guitarElectricContainer.append(artcEl);
  });
};

const renderAcousticContent = () => {
  const acoustic = guitars.filter((items) => {
    return items.type === 'Akustik';
  });

  acoustic.forEach((items) => {
    const artcEl = document.createElement('article');
    artcEl.className = 
    "flex min-w-0 flex-col gap-3 rounded-lg border border-[#44383B] bg-[#1D191B] p-5";

    const imageEl = document.createElement('img');
    imageEl.src = `${items.images}`
    imageEl.className = 
    "order-first h-56 w-full rounded-md bg-white object-contain p-3 sm:h-64";

    const nameEl = document.createElement('h2');
    nameEl.textContent = `${items.name}`;
    nameEl.className = 
    "font-['Barlow_Condensed',sans-serif] text-2xl leading-tight font-bold break-words text-[#F7F1ED]";

    const priceEl = document.createElement('h3');
    priceEl.textContent = `Rp ${items.price.toLocaleString('id-ID')}`;
    priceEl.className = 
    "mt-auto font-['Manrope',sans-serif] text-sm font-bold tabular-nums text-[#FF5149]";

    artcEl.append(nameEl, priceEl, imageEl);
    guitarAcousticContainer.append(artcEl);
  });
}

if (guitarElectricContainer) {
  renderElectricContent();
};

if (guitarAcousticContainer) {
  renderAcousticContent();
}


