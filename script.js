document.addEventListener('DOMContentLoaded', () => {
    // --- Intersection Observer for Glowing Text ---
    const glowingElements = document.querySelectorAll('h1, h2, .about-image, .milestone-image, .project-description h3');

    if (glowingElements.length > 0) {
        const observerOptions = {
            root: null, // Use the viewport as the container
            rootMargin: '0px',
            threshold: 0.5 // Trigger when 50% of the element is visible
        };

        const observerCallback = (entries, observer) => {
            entries.forEach(entry => {
                // If the element is intersecting (visible), add the glow class, otherwise remove it.
                entry.target.classList.toggle('is-glowing', entry.isIntersecting);
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);
        glowingElements.forEach(el => observer.observe(el));
    }

    // --- Comet Shower Effect ---
    const cometContainer = document.querySelector('.comet-container');

    if (cometContainer) {
        const launchComet = () => {
            const comet = document.createElement('div');
            comet.classList.add('comet');

            // Randomize properties for a natural look
            const startX = Math.random() * window.innerWidth;
            const duration = Math.random() * 7 + 5; // Duration between 5 and 12 seconds

            comet.style.left = `${startX}px`;
            comet.style.top = '0px'; // Start at the top edge; animation handles the fade-in
            comet.style.animationDuration = `${duration}s`;

            // Remove the comet from the DOM after its animation is complete to save memory
            comet.addEventListener('animationend', () => {
                comet.remove();
            });

            cometContainer.appendChild(comet);
        };

        // Launch a new comet more frequently to make the shower denser
        setInterval(launchComet, 700);
    }

    // --- Journey Path Animation ---
    const journeySection = document.querySelector('.journey-section');
    const journeyPath = document.querySelector('#journey-path');
    const journeyBallWrapper = document.querySelector('#journey-ball-wrapper');
    const milestones = document.querySelectorAll('.milestone');

    if (journeySection && journeyPath && journeyBallWrapper && milestones.length > 0) {
        const pathLength = journeyPath.getTotalLength();

        // Initialize path for drawing
        journeyPath.style.strokeDasharray = pathLength;
        journeyPath.style.strokeDashoffset = pathLength;

        const updateJourneyAnimation = () => {
            const viewportCenterY = window.innerHeight / 2;
            let totalProgress = 0;
            const numSegments = milestones.length - 1;

            // Find which segment of the journey we are in
            for (let i = 0; i < numSegments; i++) {
                const topMilestone = milestones[i];
                const bottomMilestone = milestones[i + 1];

                const topMilestoneCenterY = topMilestone.getBoundingClientRect().top + (topMilestone.offsetHeight / 2);
                const bottomMilestoneCenterY = bottomMilestone.getBoundingClientRect().top + (bottomMilestone.offsetHeight / 2);

                // Check if the viewport center is between these two milestones
                if (viewportCenterY >= topMilestoneCenterY && viewportCenterY < bottomMilestoneCenterY) {
                    const segmentDist = bottomMilestoneCenterY - topMilestoneCenterY;
                    const progressInSegment = (viewportCenterY - topMilestoneCenterY) / segmentDist;

                    const segmentProgress = progressInSegment / numSegments;
                    const baseProgress = i / numSegments;

                    totalProgress = baseProgress + segmentProgress;
                    break; // Found our segment
                }
            }

            // Handle edge cases: before the first milestone and after the last
            const firstMilestoneCenterY = milestones[0].getBoundingClientRect().top + (milestones[0].offsetHeight / 2);
            const lastMilestoneCenterY = milestones[numSegments].getBoundingClientRect().top + (milestones[numSegments].offsetHeight / 2);

            if (viewportCenterY < firstMilestoneCenterY) {
                totalProgress = 0;
            } else if (viewportCenterY >= lastMilestoneCenterY) {
                totalProgress = 1;
            }

            const progress = Math.max(0, Math.min(1, totalProgress));

            // Calculate current position on the path
            const currentLength = progress * pathLength;
            const point = journeyPath.getPointAtLength(currentLength);

            // Check if the ball is near a milestone to fade it out
            const milestoneStops = Array.from({ length: milestones.length }, (_, i) => i / numSegments);
            let isNearMilestone = false;
            const fadeThreshold = 0.025; // Fade when within 2.5% of a milestone stop

            for (const stop of milestoneStops) {
                if (Math.abs(progress - stop) < fadeThreshold) {
                    isNearMilestone = true;
                    break;
                }
            }
            journeyBallWrapper.classList.toggle('is-faded', isNearMilestone);

            journeyBallWrapper.style.transform = `translate(${point.x - (journeyBallWrapper.offsetWidth / 2)}px, ${point.y - (journeyBallWrapper.offsetHeight / 2)}px)`;
            journeyPath.style.strokeDashoffset = pathLength - currentLength;
        };

        window.addEventListener('scroll', updateJourneyAnimation, { passive: true });
        window.addEventListener('resize', updateJourneyAnimation);
        updateJourneyAnimation(); // Initial call on load
    }

    // --- Project Gallery Toggle ---
    const galleryToggles = document.querySelectorAll('.toggle-gallery-btn');

    galleryToggles.forEach(button => {
        button.addEventListener('click', () => {
            const gallery = button.nextElementSibling;
            if (gallery && gallery.classList.contains('project-gallery')) {
                gallery.classList.toggle('is-open');

                // Update button text
                const isOpen = gallery.classList.contains('is-open');
                button.textContent = isOpen ? 'Show Less' : 'Show More';
            }
        });
    });

});