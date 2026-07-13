// LINK DO GRUPO DO WHATSAPP
const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/CLUXVIP2026";

// DADOS DA EQUIPE
const teamMembers = [
  {
    name: "Carlos Luciano",
    role: "C.E.O da CLux Tecnico projectista",
    desc: "Especialista em acabamento com destaque em designer de interiore ",
    icon: "fas fa-hard-hat",
    img: "img/mano.jpg",
    initials: "CSL",
  },
  {
    name: "Eng. Carlos Manuel colaborador",
    role: "Designer de Interiores",
    desc: "Transforma ambientes com criatividade e funcionalidade.",
    icon: "fas fa-palette",
    img: "img/designer.jpg",
    initials: "CM",
  },
  {
    name: "Afonso Francisco",
    role: "Tecnico e Pintor Profissional",
    desc: "Projetos estruturais e acompanhamento de obras com excelência.",
    icon: "fas fa-drafting-compass",
    img: "img/eng.jpg",
    initials: "AF",
  },

  {
    name: "Job Cambeche",
    role: "Pintor",
    desc: "Pintor e tecnico de acabamento",
    icon: "fas fa-paint-roller",
    img: "",
    initials: "JC",
  },

  {
    name: "Osvalda Cambeche",
    role: "Pintor Profissional",
    desc: "Acabamentos de pintura de alta qualidade.",
    icon: "fas fa-paint-roller",
    img: "",
    initials: "OC",
  },
  {
    name: "Geovany Luciano",
    role: "Gestor tecnologico",
    desc: "Desenvolvidor de sistemas robustos, escalavel e seguro",
    icon: "fas fa-paint-roller",
    img: "img/dev.jpeg",
    initials: "OC",
  },
];

// LOADER SEQUENCIAL
const messages = [
  {
    text: '<i class="fas fa-hard-hat"></i> CLUX Reforma e Acabamentos',
    time: 1000,
  },
  {
    text: '<i class="fas fa-eye"></i> Visão: Ser referência nacional até 2030',
    time: 2000,
  },
  {
    text: '<i class="fas fa-bullseye"></i> Missão: Entregar obras com excelência',
    time: 3000,
  },
  {
    text: '<i class="fas fa-gem"></i> Valores: Qualidade, Pontualidade, Transparência',
    time: 4000,
  },
];

let msgIndex = 0;
const loaderMessage = document.getElementById("loaderMessage");
const progressBar = document.getElementById("progressBar");
const loader = document.getElementById("loader");
let progress = 0;

function updateLoaderMessage() {
  if (msgIndex < messages.length) {
    loaderMessage.innerHTML = messages[msgIndex].text;
    msgIndex++;
    setTimeout(updateLoaderMessage, 1000);
  }
}
updateLoaderMessage();

const progressInterval = setInterval(() => {
  progress += 2.5;
  progressBar.style.width = progress + "%";
  if (progress >= 100) {
    clearInterval(progressInterval);
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => (loader.style.display = "none"), 500);
    }, 200);
  }
}, 100);

// DARK MODE TOGGLE
const themeToggle = document.getElementById("themeToggle");
const icon = themeToggle.querySelector("i");

function setTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
    localStorage.setItem("clux-theme", "dark");
  } else {
    document.body.classList.remove("dark-mode");
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
    localStorage.setItem("clux-theme", "light");
  }
}

const savedTheme = localStorage.getItem("clux-theme");
if (savedTheme === "dark") {
  setTheme("dark");
} else if (savedTheme === "light") {
  setTheme("light");
}

themeToggle.addEventListener("click", () => {
  if (document.body.classList.contains("dark-mode")) {
    setTheme("light");
  } else {
    setTheme("dark");
  }
});

// TOAST FUNCTION
function showToast(message, isError = false) {
  const toast = document.getElementById("toastMsg");
  toast.innerHTML = `<i class="fas ${isError ? "fa-exclamation-triangle" : "fa-check-circle"}"></i> ${message}`;
  toast.style.background = isError ? "#e74c3c" : "#f39c12";
  toast.style.color = isError ? "white" : "#1e1e1e";
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
    toast.style.background = "#f39c12";
    toast.style.color = "#1e1e1e";
  }, 4000);
}

// RENDERIZAR EQUIPE
function renderTeam() {
  const teamGrid = document.getElementById("teamGrid");
  teamGrid.innerHTML = "";

  teamMembers.forEach((member) => {
    const card = document.createElement("div");
    card.classList.add("team-card");

    let imageHtml = "";
    if (member.img && member.img !== "") {
      imageHtml = `<img src="${member.img}" alt="${member.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
                        <div class="avatar-initials" style="display: none;"><span>${member.initials}</span></div>`;
    } else {
      imageHtml = `<div class="avatar-initials"><span>${member.initials}</span></div>`;
    }

    card.innerHTML = `
            ${imageHtml}
            <h3>${member.name}</h3>
            <p>${member.role}</p>
            <div class="team-desc">${member.desc}</div>
            <i class="${member.icon}"></i> ${member.role.split(" ")[0]}
          `;
    teamGrid.appendChild(card);
  });
}
renderTeam();

// NEWSLETTER
document.getElementById("btnNewsletter").addEventListener("click", () => {
  const email = document.getElementById("newsEmail").value.trim();

  if (!email) {
    showToast("Por favor, insira seu e-mail!", true);
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    showToast("Por favor, insira um e-mail válido!", true);
    return;
  }

  let subscribers = JSON.parse(
    localStorage.getItem("clux_subscribers") || "[]",
  );
  if (!subscribers.includes(email)) {
    subscribers.push(email);
    localStorage.setItem("clux_subscribers", JSON.stringify(subscribers));
  }

  if (WHATSAPP_GROUP_LINK !== "https://chat.whatsapp.com/CLUXVIP2026") {
    window.open(WHATSAPP_GROUP_LINK, "_blank");
    showToast("Redirecionando para o grupo VIP do WhatsApp!");
  } else {
    const adminMsg = `Olá! Gostaria de participar do grupo VIP da CLUX. Meu e-mail é: ${email}`;
    window.open(
      `https://wa.me/244945211775?text=${encodeURIComponent(adminMsg)}`,
      "_blank",
    );
    showToast("Solicitação enviada! Você será adicionado ao grupo VIP.");
  }

  document.getElementById("newsEmail").value = "";
});

// Menu Hamburguer
const hamburger = document.getElementById("hamburger");
const navLinksMenu = document.getElementById("navLinks");
hamburger.addEventListener("click", () =>
  navLinksMenu.classList.toggle("active"),
);
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinksMenu.classList.remove("active"));
});

// Back to top
const backBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) backBtn.classList.add("show");
  else backBtn.classList.remove("show");
});
backBtn.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);

// CARROSSEL DE IMAGENS
const imagens = [
  { img: "img/carro1.jpg", caption: "Residência Moderna" },
  { img: "img/carro2.jpg", caption: "Condomínio de Luxo" },
  { img: "img/azul3.jpg", caption: "Pintura com qualidade" },
  { img: "img/azul.jpg", caption: "Pintura com qualidade" },
  { img: "img/azul2.jpg", caption: "Pintura com qualidade" },
  { img: "img/mestre.jpg", caption: "Mestre Carlos" },
  { img: "img/casa.jpg", caption: "Casa reformada" },
  { img: "img/cota.jpg", caption: "Eng. Afonso" },
  { img: "img/led.jpg", caption: "Leds para Sala" },
  { img: "img/red.jpg", caption: "Leds para Sala" },
  { img: "img/end.jpg", caption: "" },
  { img: "img/carro1.jpg", caption: "" },
  { img: "img/carro2.jpg", caption: "" },
  { img: "img/hero.jpg", caption: "" },
  { img: "img/casa.jpg", caption: "" },
];

let imgIndex = 0;
const slidesDiv = document.getElementById("carouselSlides");
const dotsDiv = document.getElementById("carouselDots");

function buildImagens() {
  slidesDiv.innerHTML = "";
  imagens.forEach((img, i) => {
    const slide = document.createElement("div");
    slide.classList.add("carousel-slide");
    slide.innerHTML = `<img src="${img.img}" loading="lazy" onerror="this.src='https://via.placeholder.com/800x400?text=Imagem+CLUX'"><div class="carousel-caption"><h3>${img.caption}</h3></div>`;
    slidesDiv.appendChild(slide);
  });
  dotsDiv.innerHTML = "";
  imagens.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (i === imgIndex) dot.classList.add("active");
    dot.onclick = () => goToImg(i);
    dotsDiv.appendChild(dot);
  });
}

function updateImagens() {
  slidesDiv.style.transform = `translateX(-${imgIndex * 100}%)`;
  document
    .querySelectorAll(".dot")
    .forEach((dot, i) => dot.classList.toggle("active", i === imgIndex));
}

function goToImg(i) {
  imgIndex = i;
  updateImagens();
}
function nextImg() {
  imgIndex = (imgIndex + 1) % imagens.length;
  updateImagens();
}
function prevImg() {
  imgIndex = (imgIndex - 1 + imagens.length) % imagens.length;
  updateImagens();
}

buildImagens();
document.getElementById("nextSlide").onclick = nextImg;
document.getElementById("prevSlide").onclick = prevImg;
setInterval(nextImg, 5000);

// CARROSSEL DE VÍDEOS
const videos = [
  {
    video: "video/pri.mp4",
    caption: "Reforma Completa - Antes e Depois",
  },
  { video: "video/obra.mp4", caption: "Acabamento de Luxo - Detalhes" },
  { video: "video/obra3.mp4", caption: "Construção Moderna - Etapas" },
  { video: "video/obra2.mp4", caption: "Construção Moderna - Etapas" },
  { video: "video/parede.mp4", caption: "Construção Moderna - Etapas" },
  { video: "video/outro.mp4", caption: "Construção Moderna - Etapas" },
  { video: "video/vd.mp4", caption: "Acabamento de interior" },
];

let videoIndex = 0;
const videoSlidesContainer = document.getElementById("videoSlides");
const videoDotsContainer = document.getElementById("videoDots");

function buildVideos() {
  videoSlidesContainer.innerHTML = "";
  videos.forEach((v, i) => {
    const slide = document.createElement("div");
    slide.classList.add("video-slide");
    slide.innerHTML = `
            <video id="video-${i}" controls preload="metadata" playsinline>
              <source src="${v.video}" type="video/mp4">
              Seu navegador não suporta vídeo.
            </video>
            <div class="video-caption"><h3>${v.caption}</h3></div>
          `;
    videoSlidesContainer.appendChild(slide);
  });
  videoDotsContainer.innerHTML = "";
  videos.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("video-dot");
    if (i === videoIndex) dot.classList.add("active");
    dot.onclick = () => goToVideo(i);
    videoDotsContainer.appendChild(dot);
  });
}

function updateVideos() {
  videoSlidesContainer.style.transform = `translateX(-${videoIndex * 100}%)`;
  document
    .querySelectorAll(".video-dot")
    .forEach((dot, i) => dot.classList.toggle("active", i === videoIndex));
  for (let i = 0; i < videos.length; i++) {
    const video = document.getElementById(`video-${i}`);
    if (video && i !== videoIndex) video.pause();
  }
}

function goToVideo(i) {
  videoIndex = i;
  updateVideos();
}
function nextVideo() {
  videoIndex = (videoIndex + 1) % videos.length;
  updateVideos();
}
function prevVideo() {
  videoIndex = (videoIndex - 1 + videos.length) % videos.length;
  updateVideos();
}

buildVideos();
document.getElementById("nextVideoBtn").onclick = nextVideo;
document.getElementById("prevVideoBtn").onclick = prevVideo;

// GALERIA
const galeria = [
  {
    src: "img/pessoa.jpg",
    desc: "Satisfação dos clientes é nosso objetivo",
  },
  { src: "img/teto1.jpg", desc: "CLux Reforma e Acabamento" },
  { src: "img/parede.jpg", desc: "Parede Decorativa" },
  { src: "img/end.jpg", desc: "Obra Prima" },
  { src: "img/mes.jpg", desc: "Acabamento Premium" },
  { src: "img/esta.jpg", desc: "Moderno e sufisticado" },
  { src: "img/hero.jpg", desc: "Teto em Alvenaria" },
  { src: "img/guarda.jpg", desc: "Guarda-roupa" },
  { src: "img/outro.jpg", desc: "Guarda-roupa" },
];

const gallery = document.getElementById("galleryGrid");
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");

function openModal(src) {
  modalImg.src = src;
  modal.style.display = "flex";
}
document.querySelector(".close-modal").onclick = () =>
  (modal.style.display = "none");
modal.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

galeria.forEach((g) => {
  const item = document.createElement("div");
  item.classList.add("gallery-item");
  item.innerHTML = `<img src="${g.src}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x250?text=CLUX'"><p>${g.desc}</p>`;
  item.onclick = () => openModal(g.src);
  gallery.appendChild(item);
});

// DEPOIMENTOS
const depoimentos = [
  {
    texto: "Serviço excelente, recomendo a CLux!",
    autor: "— João Silva",
  },
  {
    texto: "Acabamento impecável e prazo cumprido.",
    autor: "— Maria Santos",
  },
  {
    texto: "Profissionais muito competentes e atenciosos.",
    autor: "— Carlos Alberto",
  },
  {
    texto: "Transformaram minha casa dos sonhos em realidade!",
    autor: "— Fernanda Lima",
  },
];
let depIdx = 0;
const depText = document.getElementById("depoTexto");
const depAut = document.getElementById("depoAutor");
function updateDep() {
  depText.innerText = `"${depoimentos[depIdx].texto}"`;
  depAut.innerText = depoimentos[depIdx].autor;
}
document.getElementById("prevDep").onclick = () => {
  depIdx = (depIdx - 1 + depoimentos.length) % depoimentos.length;
  updateDep();
};
document.getElementById("nextDep").onclick = () => {
  depIdx = (depIdx + 1) % depoimentos.length;
  updateDep();
};
updateDep();

// FORMULÁRIO
const form = document.getElementById("formContato");
const status = document.getElementById("statusMsg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nomeContato").value.trim();
  const email = document.getElementById("emailContato").value.trim();
  const msg = document.getElementById("msgContato").value.trim();
  if (!nome || !email || !msg) {
    status.innerHTML = "❌ Preencha todos os campos.";
    status.style.color = "red";
    return;
  }
  if (!email.includes("@")) {
    status.innerHTML = "❌ E-mail inválido.";
    status.style.color = "red";
    return;
  }
  window.open(
    `https://wa.me/244945211775?text=*CLUX REFORMA*%0A%0ANome: ${nome}%0AEmail: ${email}%0AMensagem: ${msg}`,
    "_blank",
  );
  window.location.href = `mailto:clux.reforma@gmail.com?subject=Contato CLUX - ${nome}&body=Nome: ${nome}%0AEmail: ${email}%0AMensagem: ${msg}`;
  status.innerHTML = "✅ Mensagem enviada! WhatsApp e Email abertos.";
  status.style.color = "green";
  form.reset();
  setTimeout(() => (status.innerHTML = ""), 4000);
  showToast("Mensagem enviada com sucesso!");
});

// Animação Scroll
const faders = document.querySelectorAll(".fade-up");
const obs = new IntersectionObserver(
  (e) => {
    e.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.1 },
);
faders.forEach((f) => obs.observe(f));

// Contador animado
function animateCounter(element, target, suffix = "") {
  let current = 0;
  const increment = Math.ceil(target / 50);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.innerText = target + suffix;
      clearInterval(timer);
    } else {
      element.innerText = current + suffix;
    }
  }, 30);
}

const statsSection = document.getElementById("estatisticas");
let animated = false;
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        animateCounter(document.getElementById("statProjetos"), 150, "+");
        animateCounter(document.getElementById("statClientes"), 120, "+");
        animateCounter(document.getElementById("statAnos"), 6, "+");
        animateCounter(document.getElementById("statEquipe"), 15, "+");
      }
    });
  },
  { threshold: 0.5 },
);
statObserver.observe(statsSection);
