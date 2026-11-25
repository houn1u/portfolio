const routeNames = {
  shop: { name: '商店', battles: 6 },
  blessing: { name: '额外祝福战', battles: 7 },
};

const routeButtons = document.querySelectorAll('[data-route]');
const branchName = document.querySelector('#branch-name');
const routeResult = document.querySelector('#route-result');

for (const button of routeButtons) {
  button.addEventListener('click', () => {
    const route = routeNames[button.dataset.route];
    for (const option of routeButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    branchName.textContent = route.name;
    routeResult.textContent = `9 个房间 · ${route.battles} 场战斗 · 1 次胜利结算`;
  });
}

const lightbox = document.querySelector('#lightbox');
const largeImage = lightbox.querySelector('img');
const caption = lightbox.querySelector('figcaption');

if (typeof lightbox.showModal === 'function') {
  for (const link of document.querySelectorAll('.gallery-image')) {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const description = link.querySelector('img')?.alt ?? link.textContent.trim();
      largeImage.src = link.href;
      largeImage.alt = description;
      caption.textContent = description;
      lightbox.showModal();
    });
  }
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}
