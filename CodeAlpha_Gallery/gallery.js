// Gallery JavaScript functionality
class ImageGallery {
    constructor() {
        this.currentImageIndex = 0;
        this.currentImages = [];
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadImages();
    }

    setupEventListeners() {
        // Gallery item clicks
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', (e) => this.openLightbox(e));
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.filterImages(e));
        });

        // Lightbox navigation
        document.getElementById('prev-btn').addEventListener('click', () => this.navigateImage(-1));
        document.getElementById('next-btn').addEventListener('click', () => this.navigateImage(1));

        // Close lightbox
        document.querySelector('.close-lightbox').addEventListener('click', () => this.closeLightbox());
        document.getElementById('lightbox').addEventListener('click', (e) => {
            if (e.target === document.getElementById('lightbox')) {
                this.closeLightbox();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (document.getElementById('lightbox').style.display === 'block') {
                if (e.key === 'ArrowLeft') this.navigateImage(-1);
                if (e.key === 'ArrowRight') this.navigateImage(1);
                if (e.key === 'Escape') this.closeLightbox();
            }
        });
    }

    loadImages() {
        this.currentImages = Array.from(document.querySelectorAll('.gallery-item:not(.hidden)'));
    }

    openLightbox(e) {
        const clickedItem = e.currentTarget;
        const img = clickedItem.querySelector('img');
        const title = clickedItem.querySelector('.overlay h3').textContent;
        const description = clickedItem.querySelector('.overlay p').textContent;

        // Update current images array based on current filter
        this.loadImages();
        this.currentImageIndex = this.currentImages.indexOf(clickedItem);

        // Update lightbox content
        document.getElementById('lightbox-image').src = img.src;
        document.getElementById('lightbox-image').alt = img.alt;
        document.getElementById('lightbox-title').textContent = title;
        document.getElementById('lightbox-description').textContent = description;

        // Show lightbox
        document.getElementById('lightbox').style.display = 'block';
        document.body.style.overflow = 'hidden';

        // Update navigation buttons
        this.updateNavigationButtons();
    }

    closeLightbox() {
        document.getElementById('lightbox').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    navigateImage(direction) {
        if (this.currentImages.length === 0) return;

        this.currentImageIndex += direction;

        // Handle wrap-around
        if (this.currentImageIndex < 0) {
            this.currentImageIndex = this.currentImages.length - 1;
        } else if (this.currentImageIndex >= this.currentImages.length) {
            this.currentImageIndex = 0;
        }

        // Update lightbox with new image
        const currentItem = this.currentImages[this.currentImageIndex];
        const img = currentItem.querySelector('img');
        const title = currentItem.querySelector('.overlay h3').textContent;
        const description = currentItem.querySelector('.overlay p').textContent;

        document.getElementById('lightbox-image').src = img.src;
        document.getElementById('lightbox-image').alt = img.alt;
        document.getElementById('lightbox-title').textContent = title;
        document.getElementById('lightbox-description').textContent = description;

        this.updateNavigationButtons();
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');

        // Hide navigation if only one image
        if (this.currentImages.length <= 1) {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
        } else {
            prevBtn.style.display = 'flex';
            nextBtn.style.display = 'flex';
        }
    }

    filterImages(e) {
        const filterBtn = e.target;
        const filter = filterBtn.dataset.filter;

        // Update active button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        filterBtn.classList.add('active');

        // Filter gallery items
        document.querySelectorAll('.gallery-item').forEach(item => {
            const category = item.dataset.category;
            
            if (filter === 'all' || category === filter) {
                item.classList.remove('hidden');
                // Add animation
                item.style.animation = 'none';
                setTimeout(() => {
                    item.style.animation = 'slideIn 0.6s ease forwards';
                }, 10);
            } else {
                item.classList.add('hidden');
            }
        });

        // Update current filter and reload images
        this.currentFilter = filter;
        this.loadImages();
    }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ImageGallery();
});

// Add smooth scroll behavior for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('.gallery-item img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.parentElement.style.animation = 'slideIn 0.6s ease forwards';
        });
        
        // Handle error loading
        img.addEventListener('error', function() {
            this.src = 'https://picsum.photos/seed/fallback/400/300.jpg';
            this.alt = 'Image not available';
        });
    });
});
