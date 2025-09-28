// Import Components
import ThemeManager from './components/ThemeManager.js';
import NavigationManager from './components/NavigationManager.js';
import ExperienceManager from './components/ExperienceManager.js';
import ScrollArrow from './components/ScrollArrow.js';
import AnimationManager from './components/AnimationManager.js';

// Initialize all components
document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme manager
    const themeManager = new ThemeManager();
    
    // Initialize navigation manager
    const navigationManager = new NavigationManager();
    
    // Initialize experience manager
    const experienceManager = new ExperienceManager();
    
    // Initialize scroll arrow
    const scrollArrow = new ScrollArrow();
    
    // Initialize animation manager
    const animationManager = new AnimationManager();
    
    // Performance monitoring
    const loadTime = performance.now();
    console.log(`Portfolio loaded in ${loadTime.toFixed(2)}ms`);
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Console welcome message
console.log('%c🚀 Darlene Robertson Portfolio Loaded!', 'color: #8b5cf6; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with modern web technologies and dark theme', 'color: #64748b; font-size: 12px;');
console.log('%cClick the theme toggle button to switch between light and dark modes', 'color: #ec4899; font-size: 12px;');
