document.addEventListener('DOMContentLoaded', function () {

  const services = {
    education: {
      title: "Health<br>Education",
      meta: `
        <span class="meta-pill rating">★ 4.9</span>
        <span class="meta-pill">Free</span>
        <span class="meta-pill genre">Learn</span>
      `,
      desc: "Quick, clear summaries on common health topics. Each lesson includes a short overview plus trusted YouTube videos and websites so you can learn at your own pace.",
      primary: "Start Learning",
      secondary: "ⓘ Browse Topics",
      bg: "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1920&q=80')"
    },
    consult: {
      title: "Consult a<br>Doctor",
      meta: `
        <span class="meta-pill rating">★ 4.7</span>
        <span class="meta-pill">Online</span>
        <span class="meta-pill genre">Care</span>
      `,
      desc: "Speak with licensed doctors from the comfort of your home. Get professional advice, prescriptions when needed, and peace of mind — available for both general and specialist consultations.",
      primary: "Book Consultation",
      secondary: "ⓘ How it Works",
      bg: "url('https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1920&q=80')"
    },
    hospital: {
      title: "Find<br>Hospital",
      meta: `
        <span class="meta-pill rating">★ 4.6</span>
        <span class="meta-pill">Nearby</span>
        <span class="meta-pill genre">Locate</span>
      `,
      desc: "Quickly discover hospitals and clinics near you. Filter by services, emergency readiness, and distance so you can get to the right place faster when it matters.",
      primary: " Find Near Me",
      secondary: "ⓘ View All",
      bg: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1920&q=80')"
    },
    ambulance: {
      title: "Emergency<br>Ambulance",
      meta: `
        <span class="meta-pill rating">★ 4.9</span>
        <span class="meta-pill">24/7</span>
        <span class="meta-pill genre">Urgent</span>
      `,
      desc: "Need urgent medical transport? Request an ambulance instantly. Share your location and get help on the way while we guide you on what to do until help arrives.",
      primary: " Call Ambulance",
      secondary: "ⓘ First Aid Tips",
      bg: "url('https://lexipol.brightspotcdn.com/dims4/default/f5d311d/2147483647/strip/true/crop/1536x865+0+80/resize/1000x563!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-lexipol.s3.us-east-2.amazonaws.com%2Fbrightspot%2Ffc%2F7e%2F724edc744253842875f5d3d4fa2e%2Fchatgpt-image-feb-2-2026-12-10-50-pm.png')"
    },
    symptom: {
      title: "Symptom<br>Checker",
      meta: `
        <span class="meta-pill rating">★ 4.8</span>
        <span class="meta-pill">Free</span>
        <span class="meta-pill genre">Health Tool</span>
      `,
      desc: "Describe your symptoms and get an instant summary of possible conditions, recommended next steps, and trusted medicine guidance. Always consult a real doctor for serious concerns — this is for education only.",
      primary: " Start Check",
      secondary: "ⓘ See More",
      bg: "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1920&q=80')"
    }
  };

  const hero = document.getElementById('hero');
  const heroContent = document.getElementById('heroContent');
  const heroTitle = document.getElementById('heroTitle');
  const heroMeta = document.getElementById('heroMeta');
  const heroDesc = document.getElementById('heroDesc');
  const heroPrimaryBtn = document.getElementById('heroPrimaryBtn');
  const heroSecondaryBtn = document.getElementById('heroSecondaryBtn');
  const cards = document.querySelectorAll('.service-card');
  const navBtns = document.querySelectorAll('.nav-btn');

  function switchService(key) {
    const data = services[key];
    if (!data || !heroContent) return;

    // Fade out
    heroContent.classList.add('fade');

    setTimeout(() => {
      if (heroTitle) heroTitle.innerHTML = data.title;
      if (heroMeta) heroMeta.innerHTML = data.meta;
      if (heroDesc) heroDesc.textContent = data.desc;
      if (heroPrimaryBtn) heroPrimaryBtn.textContent = data.primary;
      if (heroSecondaryBtn) heroSecondaryBtn.textContent = data.secondary;
      if (hero) hero.style.setProperty('--hero-bg', data.bg);

      // Fade in
      heroContent.classList.remove('fade');
    }, 280);

    // Update active card
    cards.forEach(card => {
      card.classList.toggle('active', card.dataset.service === key);
    });

    // Update active nav
    navBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.service === key);
    });
  }

  // Card clicks
  cards.forEach(card => {
    card.addEventListener('click', function () {
      switchService(this.dataset.service);
    });
  });

  // Nav clicks
  navBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (this.dataset.service) {
        switchService(this.dataset.service);
      }
    });
  });

  // ========== STAR RATING INTERACTION ==========
  const starSelect = document.getElementById('starSelect');
  let selectedRating = 0;

  if (starSelect) {
    const stars = starSelect.querySelectorAll('span');

    stars.forEach(star => {
      star.addEventListener('mouseover', function () {
        const val = parseInt(this.dataset.value);
        stars.forEach(s => {
          s.classList.toggle('hovered', parseInt(s.dataset.value) <= val);
        });
      });

      star.addEventListener('mouseout', function () {
        stars.forEach(s => s.classList.remove('hovered'));
      });

      star.addEventListener('click', function () {
        selectedRating = parseInt(this.dataset.value);
        stars.forEach(s => {
          s.classList.toggle('active', parseInt(s.dataset.value) <= selectedRating);
        });
      });
    });

    // ========== REVIEW FORM ==========
    const reviewForm = document.getElementById('reviewForm');
    const reviewsGrid = document.getElementById('reviewsGrid');
    const formMessage = document.getElementById('formMessage');

    if (reviewForm) {
      reviewForm.addEventListener('submit', function (e) {
        e.preventDefault();

        if (selectedRating === 0) {
          alert('Please select a star rating');
          return;
        }

        const nameInput = document.getElementById('reviewerName');
        const textInput = document.getElementById('reviewText');

        const name = nameInput ? nameInput.value.trim() : '';
        const text = textInput ? textInput.value.trim() : '';

        if (!name || !text) return;

        const initials = name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
        const starsStr = '★'.repeat(selectedRating) + '☆'.repeat(5 - selectedRating);

        // Create new review card
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
          <div class="review-header">
            <div class="avatar">${initials}</div>
            <div class="reviewer-info">
              <h4>${name}</h4>
              <div class="date">Just now</div>
            </div>
          </div>
          <div class="review-stars">${starsStr}</div>
          <p class="review-text">${text}</p>
        `;

        if (reviewsGrid) {
          reviewsGrid.prepend(card);
        }

        // Reset form
        reviewForm.reset();
        selectedRating = 0;
        stars.forEach(s => s.classList.remove('active'));

        // Show success message
        if (formMessage) {
          formMessage.style.display = 'block';
          setTimeout(() => {
            formMessage.style.display = 'none';
          }, 3500);
        }

        // Smooth scroll to the new review
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }

});