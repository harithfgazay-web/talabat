// Baghdad Restaurants Guide - Interactivity

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Parallax Effect for Hero
    const heroBg = document.getElementById('parallax-bg');
    window.addEventListener('scroll', () => {
        let offset = window.pageYOffset;
        heroBg.style.transform = `translateY(${offset * 0.5}px)`;
    });

    // 2. Reveal Animations on Scroll
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // 3. Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.background = 'rgba(10, 26, 47, 0.95)';
            document.querySelector('.logo-text').style.color = '#FFFFFF';
            document.querySelectorAll('.nav-links a').forEach(a => a.style.color = '#FFFFFF');
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.background = 'rgba(255, 255, 255, 0.7)';
            document.querySelector('.logo-text').style.color = '#0A1A2F';
            document.querySelectorAll('.nav-links a').forEach(a => a.style.color = '#0A1A2F');
        }
    });

    // 4. Populate Featured Restaurants
    const restaurantGrid = document.querySelector('.restaurant-grid');
    const restaurants = [
        {
            name: 'مطعم صمد - المنصور',
            type: 'مشويات عراقية',
            location: 'بغداد - المنصور',
            rating: 4.8,
            image: 'assets/masgouf.png',
            tag: 'الأكثر طلباً'
        },
        {
            name: 'كافيه الروضة',
            type: 'كافيه مودرن',
            location: 'بغداد - الكرادة',
            rating: 4.6,
            image: 'assets/cafe.png',
            tag: 'جو هادئ'
        },
        {
            name: 'برغر لاب - اليرموك',
            type: 'برغر فني',
            location: 'بغداد - اليرموك',
            rating: 4.9,
            image: 'assets/burger.png',
            tag: 'مميز جداً'
        }
    ];

    restaurants.forEach((res, index) => {
        const card = document.createElement('div');
        card.className = 'restaurant-card reveal';
        card.style.transitionDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="card-img">
                <img src="${res.image}" alt="${res.name}">
            </div>
            <div class="card-content">
                <span class="card-tag">${res.tag}</span>
                <h3>${res.name}</h3>
                <p class="location"><i class="fas fa-map-marker-alt"></i> ${res.location}</p>
                <div class="card-info">
                    <span class="rating"><i class="fas fa-star"></i> ${res.rating}</span>
                    <button class="btn btn-outline" style="padding: 8px 16px; font-size: 0.9rem;">عرض التفاصيل</button>
                </div>
            </div>
        `;
        restaurantGrid.appendChild(card);
    });

    // 5. Multi-step Form Logic
    const formSteps = document.querySelectorAll('.form-content');
    const stepIndicators = document.querySelectorAll('.step');
    const nextBtns = document.querySelectorAll('.next-step');
    const prevBtns = document.querySelectorAll('.prev-step');
    let currentStep = 0;

    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            formSteps[currentStep].classList.remove('active');
            stepIndicators[currentStep].classList.remove('active');
            currentStep++;
            formSteps[currentStep].classList.add('active');
            stepIndicators[currentStep].classList.add('active');
        });
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            formSteps[currentStep].classList.remove('active');
            stepIndicators[currentStep].classList.remove('active');
            currentStep--;
            formSteps[currentStep].classList.add('active');
            stepIndicators[currentStep].classList.add('active');
        });
    });

    // 6. Modal Logic
    const modal = document.getElementById('details-modal');
    const closeModal = document.querySelector('.close-modal');
    
    if (closeModal) {
        closeModal.onclick = () => modal.style.display = 'none';
    }
    
    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = 'none';
    };

    // Update restaurant cards to open modal
    document.addEventListener('click', (e) => {
        if (e.target.innerText === 'عرض التفاصيل') {
            const card = e.target.closest('.restaurant-card');
            const name = card.querySelector('h3').innerText;
            const img = card.querySelector('img').src;
            
            modal.querySelector('.modal-body').innerHTML = `
                <div class="modal-hero">
                    <img src="${img}" alt="${name}">
                </div>
                <div class="modal-info">
                    <h2>${name}</h2>
                    <div class="modal-grid">
                        <div class="modal-main">
                            <h3>قائمة الطعام (Menu)</h3>
                            <div class="menu-grid">
                                <div class="menu-item">
                                    <img src="assets/masgouf.png" alt="أكلة">
                                    <div>
                                        <h4>قوزي بغدادي</h4>
                                        <p>15,000 د.ع</p>
                                    </div>
                                </div>
                                <div class="menu-item">
                                    <img src="assets/burger.png" alt="أكلة">
                                    <div>
                                        <h4>برغر كلاسيك</h4>
                                        <p>8,000 د.ع</p>
                                    </div>
                                </div>
                            </div>
                            
                            <h3 style="margin-top: 30px;">التقييمات</h3>
                            <div class="review-card" style="padding: 20px; background: #f8f9fa; border-radius: 12px; margin-top: 15px;">
                                <strong>محمد علي</strong>
                                <p>من أفضل المطاعم التي زرتها في بغداد، الخدمة ممتازة والطعم رائع جداً.</p>
                                <span style="color: #FFD700;"><i class="fas fa-star"></i> 5.0</span>
                            </div>
                        </div>
                        <div class="modal-sidebar">
                            <div class="info-box" style="padding: 20px; border: 1px solid #eee; border-radius: 12px;">
                                <h4>أوقات العمل</h4>
                                <p>يومياً: 12:00 م - 12:00 ص</p>
                                <hr style="margin: 15px 0; opacity: 0.1;">
                                <button class="btn btn-primary" style="width: 100%; margin-bottom: 10px;"><i class="fab fa-whatsapp"></i> اطلب الآن</button>
                                <button class="btn btn-outline" style="width: 100%;"><i class="fas fa-phone"></i> اتصل بالمطعم</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            modal.style.display = 'block';
        }
    });

});
