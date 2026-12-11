(() => {
  const $ = (id) => document.getElementById(id);
  const back = $('card-back'), front = $('card-front'), button = $('draw-button');
  const labelMap = {CHALLENGE:'THỬ THÁCH',QUESTION:'SỰ THẬT',VOTE:'BÌNH CHỌN',BRAINROT:'BRAINROT'};
  let cards = [], category = 'ALL', deck = [], position = 0, revealed = false, current = null;
  const shuffle = (items) => { const a=[...items]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
  const pool = () => cards.filter(c => category==='ALL' || c.category===category);
  const refill = () => { deck=shuffle(pool()); position=0; };
  function draw(){
    if(!cards.length) return;
    if(position>=deck.length){refill(); if(deck.length>1 && current && deck[0].id===current.id)[deck[0],deck[1]]=[deck[1],deck[0]];}
    current=deck[position++];
    $('card-number').textContent='#'+String(current.id).padStart(3,'0');
    $('category-label').textContent=labelMap[current.category]||current.category;
    $('card-image').src=current.image||'/assets/memes/tung-drum.png';
    $('card-image').alt='Nhân vật brainrot';
    $('prompt').textContent=current.content;
    $('pool-count').textContent=pool().length+' LÁ';
    back.classList.add('hidden'); front.classList.remove('hidden'); front.classList.remove('reveal'); void front.offsetWidth; front.classList.add('reveal');
    revealed=true; button.innerHTML='LÁ TIẾP THEO <span>↗</span>';
  }
  function chooseCategory(value){
    category=value;
    document.querySelectorAll('.filter').forEach(b=>{const on=b.dataset.category===value;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
    refill(); current=null;
    // Changing a filter returns to the card back; the player chooses when to draw.
    back.classList.remove('hidden'); front.classList.add('hidden'); revealed=false; button.innerHTML='RÚT 1 LÁ <span>↗</span>';
  }
  async function init(){
    try{
      const response=await fetch('/data/cards.json'); if(!response.ok)throw new Error('Không tải được bộ bài');
      cards=await response.json(); if(!Array.isArray(cards)||!cards.length)throw new Error('Bộ bài trống');
      refill();
      document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>chooseCategory(b.dataset.category)));
      button.addEventListener('click',draw);
    }catch(e){console.error(e);$('prompt').textContent='Không tải được bộ bài. Kiểm tra thư mục data/cards.json.';front.classList.remove('hidden');back.classList.add('hidden');button.disabled=true;}
  }
  init();
})();
