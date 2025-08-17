const thumbnails = document.querySelectorAll('.thumbnails img'); // all thumbnail images
const mainImage = document.getElementById('mainImg'); // main display image

thumbnails.forEach(thumbnail => {
  thumbnail.addEventListener('click', () => {
    const newSrc = thumbnail.getAttribute('src');
    mainImage.setAttribute('src', newSrc);
  });
});
