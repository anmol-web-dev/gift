const input = document.querySelector('#photoUpload');
const preview = document.querySelector('#uploadPreview');
const status = document.querySelector('#uploadStatus');

function savePhotos(files) {
  const selected = [...files].filter(file => file.type.startsWith('image/')).slice(0, 6);
  preview.replaceChildren();
  if (!selected.length) { status.textContent = 'No photos selected yet.'; return; }
  status.textContent = `${selected.length} of 6 photos ready.`;
  const photos = [];
  selected.forEach((file, index) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      photos[index] = { data: reader.result, name: file.name };
      if (photos.filter(Boolean).length === selected.length) localStorage.setItem('rakhiPhotos', JSON.stringify(photos));
    });
    reader.readAsDataURL(file);
    const figure = document.createElement('figure');
    figure.innerHTML = `<span>${String(index + 1).padStart(2, '0')}</span>`;
    const image = document.createElement('img');
    image.src = URL.createObjectURL(file); image.alt = file.name; image.loading = 'lazy';
    figure.append(image); preview.append(figure);
  });
}

input.addEventListener('change', event => savePhotos(event.target.files));