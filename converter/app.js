const canvas = document.getElementById('main-canvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
const fileInput = document.getElementById('file-input');
let currentImg = null;

// Handle File Upload
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                currentImg = img;
                renderCanvas();
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
});

function renderCanvas() {
    canvas.width = currentImg.width;
    canvas.height = currentImg.height;
    ctx.drawImage(currentImg, 0, 0);
}

// Color Picker Logic
canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);

    const pixel = ctx.getImageData(x, y, 1, 1).data;
    const hex = rgbToHex(pixel[0], pixel[1], pixel[2]);

    document.getElementById('color-box').style.backgroundColor = hex;
    document.getElementById('hex-out').value = hex;
});

function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

// Image Conversion & Download
function downloadImage() {
    const format = document.getElementById('export-format').value;
    const link = document.createElement('a');
    link.download = `converted-image.${format.split('/')[1]}`;
    link.href = canvas.toDataURL(format, 0.9); // Quality 0.9
    link.click();
}