const images = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const closeBtn = document.getElementById('close');
let current = 0;

images.forEach((img, i) => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
    current = i;
  });
});

function showImage(index) {
  if (index < 0) index = images.length - 1;
  if (index >= images.length) index = 0;
  lightboxImg.src = images[index].src;
  current = index;
}

prevBtn.onclick = () => showImage(current - 1);
nextBtn.onclick = () => showImage(current + 1);
closeBtn.onclick = () => (lightbox.style.display = 'none');

lightbox.onclick = (e) => {
  if (e.target === lightbox) lightbox.style.display = 'none';
};