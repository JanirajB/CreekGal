// IMAGE MODAL LOGIC
const images = document.querySelectorAll(".gallery img");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".close");

images.forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
    modalImg.style.opacity = "0";
    modalImg.style.transform = "scale(0.8)";

    setTimeout(() => {
      modalImg.style.opacity = "1";
      modalImg.style.transform = "scale(1)";
    }, 50);
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// BIO DATA (DYNAMIC)
const bios = [
  {
    name: "Alex Johnson",
    image: "images/IMQ2.jpg",
    bio: "Front-end developer passionate about clean UI and UX."
  },
  {
    name: "Maria Lopez",
    image: "images/IMQ6.jpg",
    bio: "Photographer and visual storyteller based in Europe."
  }
];

const bioGallery = document.getElementById("bioGallery");

bios.forEach(person => {
  const card = document.createElement("div");
  card.className = "bio-card";

  card.innerHTML = `
    <img src="${person.image}" alt="${person.name}">
    <h3>${person.name}</h3>
    <p>${person.bio}</p>
  `;

  bioGallery.appendChild(card);
});
