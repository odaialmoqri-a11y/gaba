/**
 * مياه جبا - JavaScript
 * Site Name: Jiba Water
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ==========================================
    // Navigation Menu Toggle
    // ==========================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinksItems.forEach(function(link) {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }

    // ==========================================
    // Navbar Scroll Effect
    // ==========================================
    const navbar = document.querySelector('.navbar');

    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();

    // ==========================================
    // Smooth Scroll for Anchor Links
    // ==========================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const navbarHeight = navbar.offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ==========================================
    // Intersection Observer for Animations
    // ==========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animateOnScroll = function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    };

    const sectionObserver = new IntersectionObserver(animateOnScroll, observerOptions);

    // Add animation styles dynamically
    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .fade-up {
            opacity: 0;
            transform: translateY(40px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .fade-in {
            opacity: 0;
            transition: opacity 0.6s ease;
        }
        
        .scale-in {
            opacity: 0;
            transform: scale(0.9);
            transition: opacity 0.5s ease, transform 0.5s ease;
        }
    `;
    document.head.appendChild(animationStyles);

    // Apply animations to sections
    const animatedSections = document.querySelectorAll('.about, .vision, .mission, .goals, .products, .sizes, .components, .contact');
    animatedSections.forEach(function(section) {
        section.classList.add('fade-up');
        sectionObserver.observe(section);
    });

    // ==========================================
    // Cards Animation
    // ==========================================
    const cardObserver = new IntersectionObserver(animateOnScroll, {
        ...observerOptions,
        threshold: 0.1
    });

    const animatedCards = document.querySelectorAll('.goal-card, .product-card, .size-card, .component-card');
    animatedCards.forEach(function(card, index) {
        card.style.transitionDelay = `${index * 0.1}s`;
        card.classList.add('fade-up');
        cardObserver.observe(card);
    });

    // ==========================================
    // Counter Animation for Values
    // ==========================================
    function animateCounter(element, target, duration) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }

    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.component-value');
                counters.forEach(function(counter) {
                    const value = parseFloat(counter.textContent);
                    if (!isNaN(value)) {
                        animateCounter(counter, value, 2000);
                    }
                });
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const componentsSection = document.querySelector('.components');
    if (componentsSection) {
        counterObserver.observe(componentsSection);
    }

    // ==========================================
    // Parallax Effect for Hero
    // ==========================================
    const hero = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero-bg');

    if (hero && heroBg) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroHeight = hero.offsetHeight;
            
            if (scrolled < heroHeight) {
                const parallaxValue = scrolled * 0.3;
                heroBg.style.transform = `translateY(${parallaxValue}px)`;
            }
        });
    }

    // ==========================================
    // Active Navigation Link
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinksItems.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);
    highlightNavLink();

    // ==========================================
    // Add ripple effect to buttons
    // ==========================================
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(function(button) {
        button.addEventListener('click', function(e) {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            button.appendChild(ripple);
            
            setTimeout(function() {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple styles
    const rippleStyles = document.createElement('style');
    rippleStyles.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            width: 20px;
            height: 20px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple-effect 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes ripple-effect {
            to {
                transform: scale(15);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyles);

    // ==========================================
    // Preloader (if needed)
    // ==========================================
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Remove preloader if exists
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(function() {
                preloader.remove();
            }, 300);
        }
    });

    // ==========================================
    // Console Message
    // ==========================================
    console.log('مياه جبا - مياه طبيعية نقية');
    console.log('© 2024 - جميع الحقوق محفوظة');
});
// ميزة تبديل الصور التلقائي
const initSlider = () => {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let current = 0;
    const intervalTime = 5000; // التبديل كل 5 ثواني

    const nextSlide = () => {
        // إزالة الحالة النشطة
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');

        // الانتقال للعنصر التالي
        current = (current + 1) % slides.length;

        // تفعيل العنصر الجديد
        slides[current].classList.add('active');
        dots[current].classList.add('active');
    };

    // تشغيل المؤقت
    setInterval(nextSlide, intervalTime);
};

// تشغيل الدالة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initSlider);
const initSizesSlider = () => {
    const slides = document.querySelectorAll('.size-slide');
    const dots = document.querySelectorAll('.dot-size');
    let current = 0;

    function nextSize() {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');

        current = (current + 1) % slides.length;

        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    // تبديل كل 4 ثوانٍ
    setInterval(nextSize, 4000);
};

document.addEventListener('DOMContentLoaded', initSizesSlider);
const initGoalsSlider = () => {
    const goalSlides = document.querySelectorAll('.goal-slide');
    const goalDots = document.querySelectorAll('.g-dot');
    let currentGoal = 0;

    function nextGoal() {
        // إخفاء الحالي
        goalSlides[currentGoal].classList.remove('active');
        goalDots[currentGoal].classList.remove('active');

        // الانتقال للهدف التالي
        currentGoal = (currentGoal + 1) % goalSlides.length;

        // إظهار الجديد
        goalSlides[currentGoal].classList.add('active');
        goalDots[currentGoal].classList.add('active');
    }

    // تبديل تلقائي كل 6 ثوانٍ (وقت كافٍ للقراءة)
    setInterval(nextGoal, 6000);
};

// التأكد من التشغيل عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initGoalsSlider);
const initProductsSlider = () => {
    const slides = document.querySelectorAll('.product-slide');
    const dots = document.querySelectorAll('.p-dot');
    let current = 0;

    function showNextProduct() {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');

        current = (current + 1) % slides.length;

        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    // تبديل كل 5 ثوانٍ
    setInterval(showNextProduct, 5000);
};

document.addEventListener('DOMContentLoaded', initProductsSlider);
const initComponentsSlider = () => {
    const slides = document.querySelectorAll('.comp-slide');
    const dots = document.querySelectorAll('.c-dot');
    let current = 0;

    function nextComp() {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');

        current = (current + 1) % slides.length;

        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    // التبديل كل 4 ثوانٍ
    setInterval(nextComp, 4000);
};

document.addEventListener('DOMContentLoaded', initComponentsSlider);
const initStrategicGoalsSlider = () => {
    const goalsGrid = document.querySelector('.goals-grid');
    const cards = document.querySelectorAll('.goal-card');
    
    if (!goalsGrid || cards.length === 0) return;

    // 1. إضافة النقاط السفلية برمجياً (لعدم تعديل HTML)
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'goals-dots-manual';
    cards.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.className = index === 0 ? 'g-dot active' : 'g-dot';
        dot.dataset.index = index;
        dotsContainer.appendChild(dot);
    });
    goalsGrid.after(dotsContainer);

    const dots = document.querySelectorAll('.g-dot');
    let currentGoal = 0;

    // 2. دالة التحديث
    function updateGoals(index) {
        cards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        cards[index].classList.add('active');
        dots[index].classList.add('active');
        currentGoal = index;
    }

    // تفعيل البطاقة الأولى فوراً
    cards[0].classList.add('active');

    // 3. التبديل التلقائي
    let goalInterval = setInterval(() => {
        let next = (currentGoal + 1) % cards.length;
        updateGoals(next);
    }, 5000);

    // 4. التحكم عبر النقاط
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            clearInterval(goalInterval); // توقيف التبديل عند تدخل المستخدم
            updateGoals(parseInt(e.target.dataset.index));
        });
    });
};

// تشغيل الدالة
document.addEventListener('DOMContentLoaded', initStrategicGoalsSlider);
const animateCounters = () => {
    const valueElements = document.querySelectorAll('.table-value');
    
    const speed = 200; // سرعة العداد

    valueElements.forEach(valueElement => {
        const updateCount = () => {
            const target = +valueElement.innerText; // الرقم المستهدف
            const count = +valueElement.getAttribute('data-current') || 0;
            
            // حساب مقدار الزيادة
            const inc = target / speed;

            if (count < target) {
                const newValue = count + inc;
                valueElement.setAttribute('data-current', newValue);
                valueElement.innerText = newValue.toFixed(1); // تقريب لرقم عشري واحد
                setTimeout(updateCount, 1);
            } else {
                valueElement.innerText = target; // التأكد من استقرار الرقم النهائي
            }
        };

        // تشغيل العداد عند مراقبة القسم (Intersection Observer)
        const observer = new IntersectionObserver((entries) => {
            if(entries[0].isIntersecting) {
                updateCount();
                observer.unobserve(valueElement);
            }
        }, { threshold: 0.5 });

        observer.observe(valueElement);
    });
};

document.addEventListener('DOMContentLoaded', animateCounters);
/**
 * ميزة العرض المتتابع لمكونات مياه جبا
 */
const initComponentsSingleSlider = () => {
    const compGrid = document.querySelector('.components-grid');
    const compCards = document.querySelectorAll('.component-card.main-component');
    
    if (!compGrid || compCards.length === 0) return;

    // 1. إنشاء نقاط التنقل برمجياً
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'components-nav-dots';
    
    compCards.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.className = index === 0 ? 'comp-dot active' : 'comp-dot';
        dot.dataset.index = index;
        dotsContainer.appendChild(dot);
    });
    
    // إدخال النقاط بعد حاوية المكونات مباشرة
    compGrid.parentNode.insertBefore(dotsContainer, compGrid.nextSibling);

    const dots = document.querySelectorAll('.comp-dot');
    let currentCompIndex = 0;

    // 2. دالة التبديل
    function updateComponentDisplay(index) {
        compCards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        compCards[index].classList.add('active');
        dots[index].classList.add('active');
        currentCompIndex = index;
    }

    // تفعيل أول مكون عند التحميل
    compCards[0].classList.add('active');

    // 3. التبديل التلقائي (كل 4 ثوانٍ)
    let compAutoInterval = setInterval(() => {
        let nextIndex = (currentCompIndex + 1) % compCards.length;
        updateComponentDisplay(nextIndex);
    }, 4000);

    // 4. إتاحة التنقل اليدوي عند الضغط على النقاط
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            clearInterval(compAutoInterval); // توقيف التبديل التلقائي مؤقتاً
            const clickedIndex = parseInt(e.target.dataset.index);
            updateComponentDisplay(clickedIndex);
        });
    });
};

// تشغيل الوظيفة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initComponentsSingleSlider);
/**
 * نظام العرض الإعلاني المتتابع لمكونات جبا
 */
const startComponentsAdvSlider = () => {
    const gridContainer = document.querySelector('.components-grid');
    const cards = document.querySelectorAll('.component-card.main-component');
    
    if (!gridContainer || cards.length === 0) return;

    // 1. إنشاء نقاط التنقل (Dots) برمجياً
    const navContainer = document.createElement('div');
    navContainer.className = 'comp-slider-nav';
    
    cards.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.className = i === 0 ? 'comp-dot-adv active' : 'comp-dot-adv';
        dot.dataset.idx = i;
        navContainer.appendChild(dot);
    });
    
    // وضع النقاط تحت الحاوية
    gridContainer.after(navContainer);

    const allDots = document.querySelectorAll('.comp-dot-adv');
    let currentIdx = 0;

    // 2. وظيفة التبديل
    const changeComponent = (newIndex) => {
        cards.forEach(c => c.classList.remove('active'));
        allDots.forEach(d => d.classList.remove('active'));

        cards[newIndex].classList.add('active');
        allDots[newIndex].classList.add('active');
        currentIdx = newIndex;
    };

    // تشغيل المكون الأول فوراً
    cards[0].classList.add('active');

    // 3. مؤقت التبديل التلقائي (كل 5 ثوانٍ)
    let autoTimer = setInterval(() => {
        let nextIdx = (currentIdx + 1) % cards.length;
        changeComponent(nextIdx);
    }, 5000);

    // 4. إتاحة التحكم اليدوي
    allDots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            clearInterval(autoTimer); // إيقاف التبديل التلقائي عند نقر المستخدم
            changeComponent(parseInt(e.target.dataset.idx));
        });
    });
};

// التأكد من تحميل الصفحة قبل التشغيل
document.addEventListener('DOMContentLoaded', startComponentsAdvSlider);
/**
 * ميزة الظهور المتلاشي والمزخرف للخريطة/الصورة عند التمرير
 */
const startMapAnimation = () => {
    const mapElement = document.querySelector('.contact-map');
    
    if (!mapElement) return;

    // إعداد المراقبة لتفعيل الحركة عند الوصول للقسم
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3 // يبدأ التلاشي عند ظهور 30% من الخريطة
    };

    const runAnimation = function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                // إضافة الكلاس الذي يفعل حركة التلاشي والظهور من CSS
                mapElement.classList.add('map-visible');
                // توقف عن المراقبة لضمان تشغيل الحركة لمرة واحدة فقط عند التمرير
                observer.unobserve(mapElement);
            }
        });
    };

    const mapObserver = new IntersectionObserver(runAnimation, observerOptions);
    mapObserver.observe(mapElement);
};

// تشغيل الوظيفة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', startMapAnimation);
/**
 * إضافة تأثير تساقط قطرات الماء في الخلفية
 */
function createWaterDrops() {
    const container = document.querySelector('.drops-container');
    if (!container) return;

    const dropCount = 30; // عدد القطرات الظاهرة في وقت واحد

    for (let i = 0; i < dropCount; i++) {
        const drop = document.createElement('div');
        drop.className = 'drop';
        
        // توزيع عشوائي للقطرات
        const startLeft = Math.random() * 100; // مكان الظهور العرضي
        const duration = Math.random() * 2 + 2; // سرعة السقوط (بين 2 إلى 4 ثواني)
        const delay = Math.random() * 5; // وقت البدء العشوائي
        const opacity = Math.random() * 0.5; // درجة الشفافية
        const sizeMultiplier = Math.random() * 1.5; // أحجام متفاوتة للقطرات

        drop.style.left = startLeft + '%';
        drop.style.animationDuration = duration + 's';
        drop.style.animationDelay = delay + 's';
        drop.style.opacity = opacity;
        drop.style.width = (1 * sizeMultiplier) + 'px';
        
        container.appendChild(drop);
    }
}

// تشغيل التأثير عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', createWaterDrops);
