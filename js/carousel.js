
class OverlappingCarousel {
    constructor() {
      this.currentIndex = 0;
      this.cards = document.querySelectorAll('.testimonial-card');
      this.totalCards = this.cards.length;
      this.prevBtn = document.getElementById('prevBtn');
      this.nextBtn = document.getElementById('nextBtn');

      
      this.init();
  }

  init() {
      this.createIndicators();
      this.bindEvents();
      this.updateCarousel();
  }

  createIndicators() {
      for (let i = 0; i < this.totalCards; i++) {
          const indicator = document.createElement('div');
          indicator.className = `indicator ${i === this.currentIndex ? 'active' : ''}`;
          indicator.addEventListener('click', () => this.goToSlide(i));
      }
  }

  bindEvents() {
      this.nextBtn.addEventListener('click', () => this.next());
      this.prevBtn.addEventListener('click', () => this.prev());
      
      // Add touch/swipe support
      let startX = 0;
      let endX = 0;
      
      document.querySelector('.custom-carousel-container').addEventListener('touchstart', (e) => {
          startX = e.touches[0].clientX;
      });
      
      document.querySelector('.custom-carousel-container').addEventListener('touchend', (e) => {
          endX = e.changedTouches[0].clientX;
          this.handleSwipe();
      });
      
      // Keyboard navigation
      document.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowLeft') this.prev();
          if (e.key === 'ArrowRight') this.next();
      });
  }

  handleSwipe() {
      const threshold = 50;
      const diff = startX - endX;
      
      if (Math.abs(diff) > threshold) {
          if (diff > 0) {
              this.next();
          } else {
              this.prev();
          }
      }
  }

  next() {
      this.currentIndex = (this.currentIndex + 1) % this.totalCards;
      this.updateCarousel();
  }

  prev() {
      this.currentIndex = (this.currentIndex - 1 + this.totalCards) % this.totalCards;
      this.updateCarousel();
  }

  goToSlide(index) {
      this.currentIndex = index;
      this.updateCarousel();
  }

  updateCarousel() {
    this.cards.forEach((card, index) => {
        // Remove all position classes
        card.className = card.className.replace(/position-\w+/g, '');
        
        // Calculate relative position
        let relativeIndex = index - this.currentIndex;
        
        // Handle wrap-around
        if (relativeIndex > this.totalCards / 2) {
            relativeIndex -= this.totalCards;
        } else if (relativeIndex < -this.totalCards / 2) {
            relativeIndex += this.totalCards;
        }
        
        // Apply position classes
        if (relativeIndex === 0) {
            card.classList.add('position-center');
        } else if (relativeIndex === -1) {
            card.classList.add('position-left');
        } else if (relativeIndex === 1) {
            card.classList.add('position-right');
        } else if (relativeIndex < -1) {
            card.classList.add('position-hidden-left');
        } else {
            card.classList.add('position-hidden-right');
        }
    });
  }
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new OverlappingCarousel();
});