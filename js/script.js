// 1. Get elements from the HTML
const popup = document.getElementById('myPopup');
const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');

// 2. When user clicks "Learn More", show popup
openBtn.onclick = function() {
    popup.style.display = 'block'; // Changes "none" to "block"
}

// 3. When user clicks "Close", hide popup
closeBtn.onclick = function() {
    popup.style.display = 'none'; // Changes "block" back to "none"
}