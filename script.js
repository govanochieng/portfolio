document.addEventListener('DOMContentLoaded', function() {
    console.log('JavaScript loaded!');

    // Array of image filenames in the images/project folder (skip the first invalid/blank one)
    const projectImages = [
        '0d4eb3d8-d3e0-4641-9b7d-af460862a342.jpeg',
        '22f73760-d263-4e87-ac4f-d00a187b613e.jpeg',
        '262a1e85-1b56-4ca0-9fc8-c1c97ecc595d.jpeg',
        '416082ba-d086-4d19-be10-601458f8e093.jpeg',
        '9442fe89-a115-4ac1-b3fd-4df425952915.jpeg',
        'A simple calculator made with a few lines of….jpeg',
        'aa2896b0-4418-483e-9b2b-c65e2fab92fa.jpeg',
        'ab863d45-754d-44cb-9511-508c642961bf.jpeg',
        'achieve goals___.jpeg',
        'b0b714bd-7e0f-4cd4-b50d-def34fb71eec.jpeg',
        'b15dac18-a8ed-4516-829c-83a5f788d341.jpeg',
        'b534623a-7993-4a44-90b3-ded7ad0e80d6.jpeg',
        'Code design inspiration t-shirt.jpeg',
        'd52aeb0f-e4d2-40af-9171-d0225cc156d2.jpeg',
        'daily motivation.jpeg',
        'e0f74b73-fe0e-44c8-a0b8-2498a07f1d67.jpeg',
        'Experience silky-smooth edits that keep viewers….jpeg'
    ];

    function getRandomElements(arr, n) {
        const result = [];
        const taken = new Set();
        while (result.length < n && taken.size < arr.length) {
            const idx = Math.floor(Math.random() * arr.length);
            if (!taken.has(idx)) {
                result.push(arr[idx]);
                taken.add(idx);
            }
        }
        return result;
    }

    // Display 5 random images in the project gallery (no rotation)
    let selectedImages = getRandomElements(projectImages, 5);
    const gallery = document.getElementById('project-gallery');
    function renderGallery(images) {
        if (!gallery) return;
        gallery.innerHTML = '';
        images.forEach(function(filename, i) {
            const img = document.createElement('img');
            img.src = `images/project/${filename}`;
            img.alt = `Project ${i+1}`;
            gallery.appendChild(img);
        });
    }
    renderGallery(selectedImages);

    // Change images every 5 seconds
    setInterval(function() {
        selectedImages = getRandomElements(projectImages, 5);
        renderGallery(selectedImages);
    }, 5000);

    // Render all images in their original sizes in the original-gallery
    const originalGallery = document.getElementById('original-gallery');
    if (originalGallery) {
        projectImages.forEach(function(filename, i) {
            const img = document.createElement('img');
            img.src = `images/project/${filename}`;
            img.alt = `Original Project ${i+1}`;
            img.style.margin = '8px';
            img.style.display = 'inline-block';
            originalGallery.appendChild(img);
        });
    }
});

// Array of image filenames in the images folder
const images = [
    'profile1/profile1.jpg'
];

function setImage() {
    const imgElement = document.querySelector('.circle-image img');
    if (!imgElement) return;
    imgElement.src = `images/${images[0]}`;
}

document.addEventListener('DOMContentLoaded', function() {
    setImage();
});
