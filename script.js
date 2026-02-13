document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    const canvas = document.getElementById("hero-canvas");
    const context = canvas.getContext("2d");
    const loader = document.getElementById("loader");
    const progress = document.getElementById("progress");
    const totalFrames = 294;
    const currentFrame = { index: 1 }; // Start at 1
    const images = [];
    const imagePath = (index) => `images/jeep/${index}.jpg`; // path format

    // Set canvas dimensions
    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        // Set exact pixel size based on rendered CSS size
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        // Scale context if needed or just handle via render logic (our render logic uses ratios so it's auto-handling)
        // But we need to ensure the render logic uses the new canvas.width/height correctly
        render();
    }

    // Listen for resize and load events
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("load", resizeCanvas);
    // Initial call
    resizeCanvas();

    // Preload Images
    let loadedCount = 0;

    for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        img.src = imagePath(i);
        img.onload = () => {
            loadedCount++;
            const percent = (loadedCount / totalFrames) * 100;
            progress.style.width = `${percent}%`;

            if (loadedCount === totalFrames) {
                console.log("All images loaded successfully");
                initAnimation();
            }
        };
        img.onerror = () => {
            console.error(`Failed to load image: ${imagePath(i)}`);
            loadedCount++;
            const percent = (loadedCount / totalFrames) * 100;
            progress.style.width = `${percent}%`;

            if (loadedCount === totalFrames) {
                console.warn("Animation starting with missing images");
                initAnimation();
            }
        };
        images.push(img);
    }

    // Render Function
    function render() {
        // Find the image corresponding to current index (0-based for array access)
        // currentFrame.index is 1-based in our logic below, so subtract 1
        let frameIndex = Math.round(currentFrame.index) - 1;
        frameIndex = Math.max(0, Math.min(frameIndex, totalFrames - 1));

        const img = images[frameIndex];

        if (img && img.complete && img.naturalHeight !== 0) {
            context.clearRect(0, 0, canvas.width, canvas.height);

            // "Contain" logic to fix aspect ratio issues on mobile/desktop variants
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.min(hRatio, vRatio);

            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;

            // Draw image centered and contained
            context.drawImage(img,
                0, 0, img.width, img.height,
                centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
            );
        }
    }

    function initAnimation() {
        // Fade out loader
        gsap.to(loader, {
            opacity: 0,
            duration: 0.5,
            onComplete: () => loader.style.display = "none"
        });

        // Main Timeline
        const scrollTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".scroll-spacer",
                start: "top top",
                end: "bottom bottom",
                scrub: 0.1, // Faster response
                // markers: true, // for debugging
                snap: {
                    snapTo: 1 / (totalFrames - 1), // snap to nearest frame
                    duration: { min: 0.05, max: 0.1 },
                    delay: 0,
                    ease: "power1.inOut"
                }
            },
            onUpdate: render // Render on every update
        });

        // Frame Animation
        scrollTl.to(currentFrame, {
            index: totalFrames,
            ease: "none",
            duration: 1
        });

        // Text Animations
        // We attach text animations to the scroll progress
        // Calculate rough percentages for text

        // Text 1: 0% - 15%
        gsap.timeline({
            scrollTrigger: {
                trigger: ".scroll-spacer",
                start: "0% top",
                end: "20% top",
                scrub: true
            }
        })
            .to("#text-1", { opacity: 1, y: 0, duration: 1, ease: "power2.out" })
            .to("#text-1", { opacity: 0, y: -20, duration: 1, ease: "power2.in" }, "+=1");

        // Text 2: 25% - 45%
        gsap.timeline({
            scrollTrigger: {
                trigger: ".scroll-spacer",
                start: "25% top",
                end: "45% top",
                scrub: true
            }
        })
            .to("#text-2", { opacity: 1, y: 0, duration: 1, ease: "power2.out" })
            .to("#text-2", { opacity: 0, y: -20, duration: 1, ease: "power2.in" }, "+=1");

        // Text 3: 50% - 70%
        gsap.timeline({
            scrollTrigger: {
                trigger: ".scroll-spacer",
                start: "50% top",
                end: "70% top",
                scrub: true
            }
        })
            .to("#text-3", { opacity: 1, y: 0, duration: 1, ease: "power2.out" })
            .to("#text-3", { opacity: 0, y: -20, duration: 1, ease: "power2.in" }, "+=1");

        // Text 4: 75% - 95%
        gsap.timeline({
            scrollTrigger: {
                trigger: ".scroll-spacer",
                start: "80% top",
                end: "100% top",
                scrub: true
            }
        })
            .to("#text-4", { opacity: 1, y: 0, duration: 1, ease: "power2.out" });
        // Keeps text 4 visible at end? Or fade out?
        // Let's keep it visible at the end for impact

        // Initial Render
        render();

        // Content Reveal Animations
        // Content Reveal Animations
        gsap.fromTo(".glass-nav",
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
        );

        gsap.utils.toArray('.feature-card').forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.1,
                ease: "power2.out"
            });
        });

        gsap.from(".section-title", {
            scrollTrigger: {
                trigger: ".performance",
                start: "top 80%",
            },
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        });

        gsap.utils.toArray('.stat-item').forEach((item, i) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: ".stats-grid",
                    start: "top 80%",
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.2,
                ease: "back.out(1.7)"
            });
        });
    }

    // Navbar Mouse Reveal Effect
    const nav = document.querySelector('.glass-nav');
    if (nav) {
        nav.addEventListener('mousemove', (e) => {
            const rect = nav.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            nav.style.setProperty('--mouse-x', `${x}px`);
            nav.style.setProperty('--mouse-y', `${y}px`);
        });

        // Reset on leave (optional, drifts back to center)
        nav.addEventListener('mouseleave', () => {
            nav.style.setProperty('--mouse-x', `50%`);
            nav.style.setProperty('--mouse-y', `50%`);
        });
    }
});
