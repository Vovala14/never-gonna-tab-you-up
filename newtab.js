// Track tab opens
let tabCount = parseInt(localStorage.getItem('tabCount') || '0') + 1;
localStorage.setItem('tabCount', tabCount.toString());

// Generate a random number between 1 and 5
const randomNumber = Math.floor(Math.random() * 5) + 1;

// 1 in 5 chance (20%)
if (randomNumber === 1) {
    // RICKROLL TIME! - Go directly to YouTube
    location.replace('https://www.youtube.com/watch?v=dQw4w9WgXcQ&autoplay=1');
} else if (tabCount === 1 || tabCount % 5 === 0) {
    // First tab or every 5th tab - show the warning message
    // Don't redirect, let newtab.html display
} else {
    // Show blank page for other tabs
    location.replace('blank.html');
}

// If you want to see which number was rolled (for debugging), uncomment:
// console.log('Rolled:', randomNumber, 'Tab count:', tabCount);
