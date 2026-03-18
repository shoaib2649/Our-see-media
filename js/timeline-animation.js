/**
 * Timeline Animation - "What You Get" section
 * Line slowly progresses from step 1 to 6,
 * each point glows when reached.
 * Triggered when section scrolls into view.
 */
(function () {
    const wrapper = document.getElementById('timelineWrapper');
    const progress = document.getElementById('timelineProgress');
    if (!wrapper || !progress) return;

    const steps = wrapper.querySelectorAll('.process-step[data-step]');
    const totalSteps = steps.length;
    if (totalSteps === 0) return;

    let animationStarted = false;

    function animateTimeline() {
        if (animationStarted) return;
        animationStarted = true;

        const delayBetweenSteps = 600; // ms between each step
        const initialDelay = 300;     // ms before animation starts

        steps.forEach((step, index) => {
            const delay = initialDelay + (index * delayBetweenSteps);

            setTimeout(() => {
                // Update progress line height
                // First step center = 0%, last step center = 100%
                const percentage = ((index + 1) / totalSteps) * 100;
                progress.style.height = percentage + '%';

                // Activate this step (glow the point)
                step.classList.add('step-active');
            }, delay);
        });
    }

    // Intersection Observer: trigger animation when section is 30% visible
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateTimeline();
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    observer.observe(wrapper);
})();
