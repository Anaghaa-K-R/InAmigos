document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. HERO CAROUSEL ---
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    let currentSlide = 0;
    let slideInterval;

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;
        
        slides[currentSlide].classList.add('active');
    };

    const nextSlide = () => showSlide(currentSlide + 1);
    const prevSlide = () => showSlide(currentSlide - 1);

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });

    const resetInterval = () => {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 8000);
    };

    slideInterval = setInterval(nextSlide, 8000);


    // --- 2. GALLERY WAVE ENGINE ---
    const galleryTrack = document.getElementById('gallery-track');
    
    // Placeholder images (swap paths later)
    const images = [
        'assets/media__1777912082603.png',
        'assets/media__1777912102981.png',
        'assets/media__1777912115971.png',
        'assets/hand_left_1777912743615.png',
        'assets/bg_1_1777912573906.png',
        'assets/bg_2_1777912601954.png',
        'assets/bg_3_1777912637298.png',
    ];

    // Duplicate images for infinite loop
    const galleryItems = [...images, ...images, ...images];
    
    galleryItems.forEach(src => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'InAmigos gallery';
        div.appendChild(img);
        galleryTrack.appendChild(div);
    });

    const items = document.querySelectorAll('.gallery-item');
    
    // Variables for motion
    let scrollX = 0;
    const speed = 0.8; // Base scroll speed
    let mouseX = window.innerWidth / 2;
    let targetMouseX = window.innerWidth / 2;
    
    // Lerp function
    const lerp = (start, end, factor) => start + (end - start) * factor;

    // Track mouse
    document.addEventListener('mousemove', (e) => {
        targetMouseX = e.clientX;
    });

    const animateGallery = () => {
        // Infinite scroll logic
        scrollX -= speed;
        
        // Approximate width of one set of images to loop
        const itemWidth = 320 + 30; // width + gap
        const totalWidth = itemWidth * images.length;
        
        if (Math.abs(scrollX) >= totalWidth) {
            scrollX += totalWidth; // Reset seamlessly
        }

        galleryTrack.style.transform = `translateX(${scrollX}px)`;

        // Smooth mouse interpolation
        mouseX = lerp(mouseX, targetMouseX, 0.05);

        // Wave effect
        const centerY = window.innerHeight / 2;
        const centerX = window.innerWidth / 2;
        
        // Mouse shift effect on wave phase
        const mouseShift = (mouseX - centerX) * 0.002;

        items.forEach((item, index) => {
            // Get absolute position of the item relative to the screen center
            const rect = item.getBoundingClientRect();
            const itemCenterX = rect.left + rect.width / 2;
            
            // Distance from center
            const distFromCenter = itemCenterX - centerX;
            
            // Normalize distance for depth effect (-1 to 1)
            const normalizedDist = distFromCenter / (window.innerWidth / 1.5);
            
            // Calculate Wave Y position
            // Base sine wave based on index + moving phase
            const phase = (Date.now() * 0.001) + (index * 0.5) + mouseShift;
            const waveY = Math.sin(phase) * 50; // 50px amplitude

            // Depth effect (scale & opacity)
            // Center is closer (larger, more opaque)
            const depthScale = Math.max(0.7, 1 - Math.abs(normalizedDist) * 0.5);
            const depthOpacity = Math.max(0.3, 1 - Math.abs(normalizedDist) * 0.8);

            // Apply transforms (unless hovered)
            if (!item.matches(':hover')) {
                item.style.transform = `translateY(${waveY}px) scale(${depthScale})`;
                item.style.opacity = depthOpacity;
                item.style.filter = `brightness(${0.5 + depthOpacity*0.5})`;
            } else {
                item.style.opacity = 1;
            }
        });

        requestAnimationFrame(animateGallery);
    };

    animateGallery();


    // --- 3. STATS COUNTER ---
    const stats = document.querySelectorAll('.stat-number');
    let counted = false;

    const animateStats = () => {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const duration = 2000; // ms
            const stepTime = Math.abs(Math.floor(duration / target));
            
            let current = 0;
            const increment = target / (duration / 16); // 60fps approx

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.innerText = target + "+";
                    clearInterval(timer);
                } else {
                    stat.innerText = Math.ceil(current);
                }
            }, 16);
        });
    };

    const statsSection = document.getElementById('stats');
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !counted) {
            animateStats();
            counted = true;
        }
    }, { threshold: 0.5 });

    observer.observe(statsSection);

    // --- 4. JOURNEY SLIDER ---
    const jSlides = document.querySelectorAll('.journey-slide');
    const jPrevBtn = document.getElementById('journey-prev');
    const jNextBtn = document.getElementById('journey-next');
    const jDots = document.querySelectorAll('.journey-pagination .dot');
    let jCurrent = 0;

    if (jSlides.length > 0) {
        const showJSlide = (index) => {
            jSlides.forEach(s => s.classList.remove('active'));
            jDots.forEach(d => d.classList.remove('active'));
            
            if (index >= jSlides.length) jCurrent = 0;
            else if (index < 0) jCurrent = jSlides.length - 1;
            else jCurrent = index;
            
            jSlides[jCurrent].classList.add('active');
            if (jDots[jCurrent]) jDots[jCurrent].classList.add('active');
        };

        if (jNextBtn) jNextBtn.addEventListener('click', () => showJSlide(jCurrent + 1));
        if (jPrevBtn) jPrevBtn.addEventListener('click', () => showJSlide(jCurrent - 1));
        
        jDots.forEach((dot, index) => {
            dot.addEventListener('click', () => showJSlide(index));
        });
    }
});
