
function initTask1() {
    const shapes = document.querySelectorAll('.shape');

    shapes.forEach(shape => {
        // Hover effects are handled by CSS, but click events are managed here
        shape.addEventListener('click', function(event) {
            // Prevent event bubbling
            event.stopPropagation();

            // Get shape name from ID
            const shapeMap = {
                'shape-circle': 'Circle',
                'shape-rect': 'Rectangle',
                'shape-polygon': 'Triangle Polygon'
            };

            const shapeName = shapeMap[this.id];
            alert(`You clicked on: ${shapeName}`);
        });

        // Optional: Add visual feedback on click
        shape.addEventListener('mousedown', function() {
            this.style.opacity = '0.7';
        });

        shape.addEventListener('mouseup', function() {
            this.style.opacity = '1';
        });
    });
}

// ============================================================================
// TASK 2: CANVAS COMPLEX SHAPE - SUN PATTERN (PA 1002)
// ============================================================================


function initTask2() {
    const canvas = document.getElementById('task2-canvas');
    const ctx = canvas.getContext('2d');

    // Clear canvas with gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(1, '#E0F6FF');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Sun center position
    const sunX = canvas.width / 2;
    const sunY = canvas.height / 2;
    const sunRadius = 50;
    const rayCount = 12;

    // Draw sun rays using fillRect
    ctx.fillStyle = '#FFD700';
    ctx.save();
    ctx.translate(sunX, sunY);

    for (let i = 0; i < rayCount; i++) {
        ctx.rotate((Math.PI * 2) / rayCount);
        ctx.fillRect(-8, -130, 16, 80); // Draw ray
    }

    ctx.restore();

    // Draw sun circle (using arc)
    ctx.fillStyle = '#FFA500';
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FF8C00';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Draw inner sun circle
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius - 15, 0, Math.PI * 2);
    ctx.fill();

    // Draw decorative circles around sun
    ctx.strokeStyle = '#FFB6C1';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);

    for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(sunX, sunY, sunRadius + 40 + i * 30, 0, Math.PI * 2);
        ctx.stroke();
    }

    ctx.setLineDash([]);

    // Add some decorative patterns using lineTo and arc
    ctx.strokeStyle = '#FF69B4';
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 / 8) * i;
        const x1 = sunX + Math.cos(angle) * (sunRadius + 70);
        const y1 = sunY + Math.sin(angle) * (sunRadius + 70);

        ctx.beginPath();
        ctx.arc(x1, y1, 15, 0, Math.PI * 2);
        ctx.stroke();

        // Draw small lines from main sun to outer circles
        ctx.beginPath();
        ctx.moveTo(sunX, sunY);
        ctx.lineTo(x1, y1);
        ctx.stroke();
    }
}

// ============================================================================
// TASK 3: INTERACTIVE SVG VENUE MAP (PA 1003)
// ============================================================================

/**
 * Initialize Task 3: Interactive venue map
 * - 4+ sections with different colors
 * - Mouseover highlights sections
 * - Click events display section details
 */
function initTask3() {
    const venueSections = document.querySelectorAll('.venue-section');
    const infoBox = document.getElementById('venue-info');
    const infoText = document.getElementById('venue-info-text');

    venueSections.forEach(section => {
        // Mouseover event: Display section info
        section.addEventListener('mouseover', function() {
            const name = this.getAttribute('data-name');
            const capacity = this.getAttribute('data-capacity');

            infoText.textContent = `📍 ${name} | Capacity: ${capacity}`;
            infoBox.style.display = 'block';
        });

        // Mouseout event: Hide info box
        section.addEventListener('mouseout', function() {
            infoBox.style.display = 'none';
        });

        // Click event: Show detailed alert
        section.addEventListener('click', function(event) {
            event.stopPropagation();
            const name = this.getAttribute('data-name');
            const capacity = this.getAttribute('data-capacity');

            alert(`Section Details:\n\nName: ${name}\nCapacity: ${capacity}\n\nClick to proceed with booking!`);
        });
    });
}

// ============================================================================
// TASK 4: CANVAS SPEAKER BADGE (PA 1004)
// ============================================================================

/**
 * Initialize Task 4: Dynamic speaker badge
 * - Input fields for speaker name and role
 * - Button to generate badge
 * - Canvas draws badge with speaker info
 */
function initTask4() {
    const generateBtn = document.getElementById('generate-badge-btn');
    const nameInput = document.getElementById('speaker-name-input');
    const roleInput = document.getElementById('speaker-role-input');

    // Generate badge on button click
    generateBtn.addEventListener('click', drawSpeakerBadge);

    // Draw badge on page load
    drawSpeakerBadge();
}

/**
 * Draw speaker badge on canvas
 * Uses JavaScript variables for dynamic content
 */
function drawSpeakerBadge() {
    const canvas = document.getElementById('task4-canvas');
    const ctx = canvas.getContext('2d');
    const speakerName = document.getElementById('speaker-name-input').value || 'Speaker Name';
    const speakerRole = document.getElementById('speaker-role-input').value || 'Role';

    // Clear canvas
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw badge background with gradient
    const badgeGradient = ctx.createLinearGradient(50, 50, 350, 450);
    badgeGradient.addColorStop(0, '#667eea');
    badgeGradient.addColorStop(1, '#764ba2');
    ctx.fillStyle = badgeGradient;
    ctx.fillRect(50, 50, 300, 400);

    // Draw decorative border
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 3;
    ctx.strokeRect(50, 50, 300, 400);

    // Draw corner decorations (small circles)
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(60, 60, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(340, 60, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(60, 440, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(340, 440, 8, 0, Math.PI * 2);
    ctx.fill();

    // Draw event logo (simple geometric design)
    drawEventLogo(ctx, 200, 120);

    // Draw speaker name
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(speakerName, 200, 240);

    // Draw separator line
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(80, 260);
    ctx.lineTo(320, 260);
    ctx.stroke();

    // Draw role/position
    ctx.font = 'italic 18px Arial';
    ctx.fillStyle = '#FFD700';
    ctx.fillText(speakerRole, 200, 300);

    // Draw event details at bottom
    ctx.font = '14px Arial';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('Annual Tech Conference 2026', 200, 370);
    ctx.fillText('Web & Graphics Summit', 200, 395);
}

/**
 * Draw a simple event logo on the badge
 */
function drawEventLogo(ctx, x, y) {
    // Draw a star-like logo
    ctx.fillStyle = '#FFD700';
    const points = 5;
    const outerRadius = 20;
    const innerRadius = 10;

    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = (i * Math.PI) / points - Math.PI / 2;
        const px = x + Math.cos(angle) * radius;
        const py = y + Math.sin(angle) * radius;

        if (i === 0) {
            ctx.moveTo(px, py);
        } else {
            ctx.lineTo(px, py);
        }
    }
    ctx.closePath();
    ctx.fill();

    // Draw inner circle
    ctx.fillStyle = '#764ba2';
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
}

// ============================================================================
// TASK 5: SVG INTERACTIVE BAR CHART (PA 1005)
// ============================================================================

/**
 * Initialize Task 5: Interactive bar chart
 * - Hover effects highlight bars
 * - Click events show bar details
 */
function initTask5() {
    const chartBars = document.querySelectorAll('.chart-bar');
    const infoBox = document.getElementById('chart-info');
    const infoText = document.getElementById('chart-info-text');

    chartBars.forEach(bar => {
        // Mouseover event: Display bar info
        bar.addEventListener('mouseover', function() {
            const label = this.getAttribute('data-label');
            const value = this.getAttribute('data-value');

            infoText.textContent = `📊 ${label}: ${value}% - Proficiency Level Indicator`;
            infoBox.style.display = 'block';
        });

        // Mouseout event: Hide info box
        bar.addEventListener('mouseout', function() {
            infoBox.style.display = 'none';
        });

        // Click event: Show detailed chart information
        bar.addEventListener('click', function(event) {
            event.stopPropagation();
            const label = this.getAttribute('data-label');
            const value = this.getAttribute('data-value');

            const details = `
${label} Proficiency Level

Current Level: ${value}%
Status: ${getStatusLabel(parseInt(value))}

Description: This chart shows proficiency levels across different technologies.
Higher values indicate greater expertise and experience.

Certification: ${value >= 80 ? '✓ Advanced Level' : value >= 50 ? '~ Intermediate Level' : '○ Beginner Level'}
            `;

            alert(details.trim());
        });
    });
}

/**
 * Helper function to get status label based on value
 */
function getStatusLabel(value) {
    if (value >= 90) return 'Expert';
    if (value >= 70) return 'Advanced';
    if (value >= 50) return 'Intermediate';
    return 'Beginner';
}

// ============================================================================
// TASK 6: CANVAS DYNAMIC PATTERN & ANIMATION (PA 1006)
// ============================================================================

/**
 * Task 6 state management
 */
const task6State = {
    isAnimating: false,
    colorScheme: 0,
    animationId: null,
    frame: 0
};

// Color schemes for animation
const colorSchemes = [
    {
        bg: '#1a1a2e',
        primary: '#16213e',
        secondary: '#0f3460',
        accent: '#e94560',
        light: '#f39c12'
    },
    {
        bg: '#0a0e27',
        primary: '#16213e',
        secondary: '#1a472a',
        accent: '#2ecc71',
        light: '#3498db'
    },
    {
        bg: '#2c1810',
        primary: '#5c4f47',
        secondary: '#3d2817',
        accent: '#d4a574',
        light: '#f5deb3'
    }
];

/**
 * Initialize Task 6: Dynamic Canvas animation
 * - Generates pattern using loops and functions
 * - Click buttons to start/stop animation and change colors
 */
function initTask6() {
    const toggleBtn = document.getElementById('toggle-animation-btn');
    const colorBtn = document.getElementById('change-color-btn');
    const resetBtn = document.getElementById('clear-animation-btn');

    toggleBtn.addEventListener('click', toggleAnimation);
    colorBtn.addEventListener('click', changeColorScheme);
    resetBtn.addEventListener('click', resetAnimation);

    // Draw initial pattern
    drawTask6Pattern();
}

/**
 * Toggle animation on/off
 */
function toggleAnimation() {
    task6State.isAnimating = !task6State.isAnimating;
    const btn = document.getElementById('toggle-animation-btn');

    if (task6State.isAnimating) {
        btn.textContent = 'Stop Animation';
        btn.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
        animateTask6();
    } else {
        btn.textContent = 'Start Animation';
        btn.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        if (task6State.animationId) {
            cancelAnimationFrame(task6State.animationId);
        }
    }
}

/**
 * Change color scheme
 */
function changeColorScheme() {
    task6State.colorScheme = (task6State.colorScheme + 1) % colorSchemes.length;
    drawTask6Pattern();
}

/**
 * Reset animation and pattern
 */
function resetAnimation() {
    task6State.isAnimating = false;
    task6State.frame = 0;
    task6State.colorScheme = 0;

    const toggleBtn = document.getElementById('toggle-animation-btn');
    toggleBtn.textContent = 'Start Animation';
    toggleBtn.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';

    if (task6State.animationId) {
        cancelAnimationFrame(task6State.animationId);
    }

    drawTask6Pattern();
}

/**
 * Draw the main pattern on canvas
 * Uses nested loops to generate geometric shapes
 */
function drawTask6Pattern() {
    const canvas = document.getElementById('task6-canvas');
    const ctx = canvas.getContext('2d');
    const colors = colorSchemes[task6State.colorScheme];

    // Clear canvas with background color
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Generate grid of geometric shapes
    const gridSize = 80;
    const rows = Math.ceil(canvas.height / gridSize);
    const cols = Math.ceil(canvas.width / gridSize);

    // Draw shapes in grid pattern using loops
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const x = col * gridSize + gridSize / 2;
            const y = row * gridSize + gridSize / 2;

            // Determine shape type based on position
            const shapeType = (row + col) % 3;

            switch (shapeType) {
                case 0:
                    drawCircleShape(ctx, x, y, gridSize, colors);
                    break;
                case 1:
                    drawSquareShape(ctx, x, y, gridSize, colors);
                    break;
                case 2:
                    drawTriangleShape(ctx, x, y, gridSize, colors);
                    break;
            }
        }
    }

    // Draw animated center element if animating
    if (task6State.isAnimating) {
        drawAnimatedCenter(ctx, canvas, colors);
    }
}

/**
 * Draw circle shape
 */
function drawCircleShape(ctx, x, y, size, colors) {
    ctx.fillStyle = colors.primary;
    ctx.beginPath();
    ctx.arc(x, y, size / 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Add inner circle
    ctx.fillStyle = colors.secondary;
    ctx.beginPath();
    ctx.arc(x, y, size / 6, 0, Math.PI * 2);
    ctx.fill();
}

/**
 * Draw square shape
 */
function drawSquareShape(ctx, x, y, size, colors) {
    const half = (size / 3);

    ctx.fillStyle = colors.secondary;
    ctx.fillRect(x - half, y - half, size / 3, size / 3);

    ctx.strokeStyle = colors.light;
    ctx.lineWidth = 2;
    ctx.strokeRect(x - half, y - half, size / 3, size / 3);

    // Draw diagonal lines
    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - half, y - half);
    ctx.lineTo(x + half, y + half);
    ctx.stroke();
}

/**
 * Draw triangle shape
 */
function drawTriangleShape(ctx, x, y, size, colors) {
    const height = (size / 3) * Math.sqrt(3) / 2;
    const width = size / 3;

    ctx.fillStyle = colors.primary;
    ctx.beginPath();
    ctx.moveTo(x, y - height);
    ctx.lineTo(x + width, y + height / 2);
    ctx.lineTo(x - width, y + height / 2);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = colors.light;
    ctx.lineWidth = 2;
    ctx.stroke();
}

/**
 * Draw animated center element
 */
function drawAnimatedCenter(ctx, canvas, colors) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const baseRadius = 30;
    const animatedRadius = baseRadius + Math.sin(task6State.frame * 0.1) * 15;

    // Draw expanding circle
    ctx.fillStyle = colors.accent;
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.arc(centerX, centerY, animatedRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1.0;

    // Draw rotating star
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate((task6State.frame * Math.PI) / 30);

    ctx.strokeStyle = colors.light;
    ctx.lineWidth = 2;
    drawStar(ctx, 0, 0, 5, baseRadius, baseRadius / 2);

    ctx.restore();
}

/**
 * Helper function to draw a star
 */
function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
    let step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);

    for (let i = 0; i < spikes * 2; i++) {
        let radius = i % 2 === 0 ? outerRadius : innerRadius;
        let x = cx + Math.sin(i * step) * radius;
        let y = cy - Math.cos(i * step) * radius;
        ctx.lineTo(x, y);
    }

    ctx.closePath();
    ctx.stroke();
}

/**
 * Animate Task 6 pattern
 */
function animateTask6() {
    if (!task6State.isAnimating) return;

    task6State.frame++;
    drawTask6Pattern();

    task6State.animationId = requestAnimationFrame(animateTask6);
}

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * Initialize all tasks when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing Graphics & Interactive Content Tasks...');

    // Initialize all tasks
    initTask1();
    console.log('✓ Task 1: SVG Shapes initialized');

    initTask2();
    console.log('✓ Task 2: Canvas Complex Shape initialized');

    initTask3();
    console.log('✓ Task 3: SVG Venue Map initialized');

    initTask4();
    console.log('✓ Task 4: Canvas Speaker Badge initialized');

    initTask5();
    console.log('✓ Task 5: SVG Interactive Chart initialized');

    initTask6();
    console.log('✓ Task 6: Canvas Dynamic Animation initialized');

    console.log('All tasks initialized successfully!');
});
