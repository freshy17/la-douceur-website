// DATA
const menuItems = [
  {
    name: "Strawberry Dream",
    desc: "เค้กสตรอว์เบอร์รี่สดกับครีมสดวิปปิ้ง เบาและหอมหวาน",
    price: "฿350",
    emoji: "🍓",
    tag: "birthday",
    badge: "Best Seller",
  },
  {
    name: "Chocolate Royale",
    desc: "ดาร์กช็อกโกแลต 70% ลาวาครีมกานาช ละลายในปาก",
    price: "฿420",
    emoji: "🍫",
    tag: "birthday",
    badge: "ยอดนิยม",
  },
  {
    name: "Matcha Zen",
    desc: "มัทฉะออร์แกนิกจากเกียวโต ผสมครีมชีสอ่อนนุ่ม",
    price: "฿390",
    emoji: "🍵",
    tag: "seasonal",
    badge: "ใหม่",
  },
  {
    name: "Wedding Blossom",
    desc: "เค้กแต่งงาน 3 ชั้น ดอกไม้น้ำตาลแฮนด์เมด สง่างาม",
    price: "฿2,800",
    emoji: "💐",
    tag: "wedding",
    badge: "พรีเมียม",
  },
  {
    name: "Mango Tango",
    desc: "มะม่วงน้ำดอกไม้สุกหอม ครีมมะพร้าวอ่อน รสชาติแบบไทย",
    price: "฿360",
    emoji: "🥭",
    tag: "seasonal",
    badge: "ฤดูร้อน",
  },
  {
    name: "Your Dream Cake",
    desc: "ออกแบบเค้กตามใจคุณ ทุกรูปแบบ ทุกโอกาส ทุกขนาด",
    price: "ราคาตามขนาด",
    emoji: "✨",
    tag: "custom",
    badge: "Custom",
  },
];

const reviews = [
  {
    name: "คุณนิดา ว.",
    date: "มีนาคม 2025",
    stars: 5,
    text: "สั่งเค้กวันเกิดให้แม่ สวยมากค่ะ เหมือนในรูปเลย อร่อยด้วย ครีมไม่หวานเกิน ประทับใจมาก จะสั่งอีกแน่นอน!",
    emoji: "👩",
  },
  {
    name: "คุณมาร์ค C.",
    date: "กุมภาพันธ์ 2025",
    stars: 5,
    text: "Wedding cake สวยมาก ทุกรายละเอียดละเอียดอ่อน แขกทุกคนชมหมดเลย และอร่อยมากๆ ขอบคุณทีมงานครับ!",
    emoji: "🤵",
  },
  {
    name: "คุณพิม ล.",
    date: "เมษายน 2025",
    stars: 5,
    text: "Matcha cake อร่อยมาก กลิ่นมัทฉะหอมแท้ ไม่ได้กลิ่นเทียม ครีมชีสเนื้อนุ่มมาก จะกลับมาซื้ออีกแน่ๆ ค่ะ",
    emoji: "👩‍💼",
  },
];

//RENDER MENU
function renderMenu(filter = "all") {
  const grid = document.getElementById("menuGrid");
  // ล้างของเก่าทิ้ง เพื่อไม่ให้ค่าซ้ำ
  grid.innerHTML = "";
  const items =
    filter === "all" ? menuItems : menuItems.filter((i) => i.tag === filter);
  // item = ข้อมูลเมนูแต่ละตัว
  // idx = ลำดับ (ใช้ทำ animation delay)
  items.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "menu-card";
    card.style.animationDelay = `${idx * 0.08}s`;
    card.style.animation = "fadeUp 0.5s ease both";
    card.innerHTML = `
        <div class="menu-card-img">${item.emoji}</div>
        <div class="menu-card-body">
            <div class="menu-card-name">${item.name}</div>
            <div class="menu-card-desc">${item.desc}</div>
            <div class="menu-card-footer">
                <span class="price">${item.price}</span>
                <span class="badge">${item.badge}</span>
            </div>
        </div>`;
    grid.appendChild(card);
  });
}

// cat = หมวดหมู่ที่เลือก
function filterMenu(cat, btn) {
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderMenu(cat);
}

//RENDER REVIEW
function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  reviews.forEach(r => {
    const card = document.createElement("div");
    card.className = "review-card";
    card.innerHTML = `
        <div class="stars">${'⭐'.repeat(r.stars)}</div>
        <div class="review-text">${r.text}</div>
        <div class="reviewer">
          <div class="avatar">${r.emoji}</div>
          <div>
            <div class="reviewer-name">${r.name}</div>
            <div class="reviewer-date">${r.date}</div>
          </div>
        </div>
        </div>`;
    grid.appendChild(card);
  });
}

// HAMBURGER
const ham = document.getElementById("hamburger");
const mob = document.getElementById("mobileMenu");

if (ham && mob) {
  ham.addEventListener("click", () => {
    ham.classList.toggle("open");
    mob.classList.toggle("open");
  });
}

function closeMobile() {
  ham.classList.remove("open");
  mob.classList.remove("open");
}

//SCROLL
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  const st = document.getElementById('scrollTop');
  if (window.scrollY > 50) 
    nav.classList.add('scrolled');
  else
    nav.classList.remove('scrolled');
  if (window.scrollY > 400) 
    st.classList.add('show');
  else
    st.classList.remove('show');
})

//FORM
function submitForm() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

//INIT
renderMenu();
renderReviews();