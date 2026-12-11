(() => {
  const els = {
    card: document.getElementById('game-card'),
    number: document.getElementById('card-number'),
    category: document.getElementById('category-label'),
    emoji: document.getElementById('meme-emoji'),
    caption: document.getElementById('meme-caption'),
    prompt: document.getElementById('prompt'),
    subtitle: document.getElementById('subtitle'),
    count: document.getElementById('pool-count'),
    next: document.getElementById('next-button'),
    skip: document.getElementById('skip-button'),
    toast: document.getElementById('toast')
  };

  let cards = [];
  let category = 'ALL';
  let deck = [];
  let position = 0;
  let currentCard = null;
  let toastTimer;

  const shuffle = (items) => {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };

  const getPool = () => cards.filter(card => category === 'ALL' || card.category === category);

  function refillDeck() {
    deck = shuffle(getPool());
    position = 0;
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 1800);
  }

  function render(card) {
    if (!card) return;
    currentCard = card;
    els.number.textContent = `CARD ${String(card.id).padStart(3, '0')}`;
    els.category.textContent = card.category;
    els.emoji.textContent = card.emoji || '🤡';
    els.caption.textContent = card.memeCaption || 'CERTIFIED CHAOS';
    els.prompt.textContent = card.content;
    els.subtitle.textContent = card.subtitle || 'No explanation needed.';
    els.count.textContent = `${getPool().length} CARDS IN THE DECK`;
    els.card.classList.remove('is-changing');
  }

  function nextCard() {
    const pool = getPool();
    if (!pool.length) {
      showToast('No cards in this category yet 💀');
      return;
    }
    if (position >= deck.length) {
      refillDeck();
      if (deck.length > 1 && currentCard && deck[0].id === currentCard.id) {
        [deck[0], deck[1]] = [deck[1], deck[0]];
      }
      showToast('Deck reshuffled. CHAOS CONTINUES.');
    }
    const card = deck[position++];
    els.card.classList.add('is-changing');
    window.setTimeout(() => render(card), 130);
  }

  function setCategory(nextCategory) {
    category = nextCategory;
    document.querySelectorAll('.filter').forEach(button => {
      const active = button.dataset.category === category;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    refillDeck();
    nextCard();
  }

  async function init() {
    try {
      const response = await fetch('/data/cards.json');
      if (!response.ok) throw new Error('Could not load cards');
      cards = await response.json();
      if (!Array.isArray(cards) || cards.length === 0) throw new Error('No cards found');
      refillDeck();
      render(deck[position++]);
      document.querySelectorAll('.filter').forEach(button => {
        button.addEventListener('click', () => setCategory(button.dataset.category));
      });
      els.next.addEventListener('click', nextCard);
      els.skip.addEventListener('click', nextCard);
      document.addEventListener('keydown', event => {
        if (event.code === 'Space' && !['BUTTON', 'INPUT'].includes(document.activeElement.tagName)) {
          event.preventDefault();
          nextCard();
        }
      });
    } catch (error) {
      console.error(error);
      els.prompt.textContent = 'Oops. The cards got lost at sea.';
      els.subtitle.textContent = 'Check that data/cards.json exists and try again.';
      showToast('Could not load the card deck.');
    }
  }

  init();
})();
