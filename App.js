// ===== FORM ORDER =====
const form = document.getElementById("orderForm");
const burgerSelect = document.getElementById("burgerSelect");
form.addEventListener("submit", e=>{
  e.preventDefault();
  Swal.fire({
    icon:"success",
    title:"Order Successful 🍔",
    text:`Your ${burgerSelect.value} is being prepared!`,
    timer:2500,
    showConfirmButton:false
  });
  form.reset();
});

// ===== CARD ORDER BUTTON =====
document.querySelectorAll(".orderBtn").forEach(btn=>{
  btn.addEventListener("click", e=>{
    const name = e.target.closest(".item").dataset.name;
    burgerSelect.value = name;
    Swal.fire({
      icon:"success",
      title:"Order Placed!",
      text:`${name} added to order 🍔`,
      timer:2000,
      showConfirmButton:false
    });
    document.getElementById("order").scrollIntoView({behavior:"smooth"});
  });
});

// ===== VIDEO POPUP =====
const playBtn = document.getElementById("playVideoBtn");
const videoPopup = document.getElementById("videoPopup");
const closeVideo = document.getElementById("closeVideo");

playBtn.addEventListener("click", ()=>{
  videoPopup.style.display="flex";
});

closeVideo.addEventListener("click", ()=>{
  videoPopup.style.display="none";
  const iframe = videoPopup.querySelector("iframe");
  iframe.src = iframe.src; // stop YouTube
});

// ===== MOBILE NAVBAR =====
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
menuToggle.addEventListener("click", ()=> navbar.classList.toggle("active"));

// ===== DARK MODE =====
const darkToggle = document.getElementById("darkModeToggle");
darkToggle.addEventListener("click", ()=> document.body.classList.toggle("dark"));

// ===== SMOOTH SCROLL NAV LINKS =====
document.querySelectorAll('.nav-link').forEach(link=>{
  link.addEventListener('click', e=>{
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    if(navbar.classList.contains("active")) navbar.classList.remove("active");
  });
});

// ===== PARTICLES JS =====
particlesJS("particles-js",{
  "particles":{"number":{"value":60,"density":{"enable":true,"value_area":800}},"color":{"value":"#ff9800"},"shape":{"type":"circle"},"opacity":{"value":0.5},"size":{"value":3},"line_linked":{"enable":true,"distance":150,"color":"#ff9800","opacity":0.4,"width":1},"move":{"enable":true,"speed":2}},
  "interactivity":{"detect_on":"canvas","events":{"onhover":{"enable":true,"mode":"grab"}},"modes":{"grab":{"distance":140,"line_linked":{"opacity":1}}}}
});
