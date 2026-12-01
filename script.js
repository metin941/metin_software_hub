// Live search / filter functionality
document.getElementById('searchInput').addEventListener('input', function (e) {
    const term = e.target.value.toLowerCase().trim();
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const keywords = card.getAttribute('data-name');
        if (keywords.includes(term)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
});

// Simple local download counter simulation (persists in localStorage)
function trackDownload(appKey) {
    let count = parseInt(localStorage.getItem('dl_' + appKey) || (appKey === 'radio' ? 124 : 89));
    count++;
    localStorage.setItem('dl_' + appKey, count);
    
    const countEl = document.getElementById('dl-' + appKey);
    if (countEl) {
        countEl.textContent = count;
    }
}

// Load saved download counts on startup
window.addEventListener('DOMContentLoaded', () => {
    ['radio', 'desigo'].forEach(appKey => {
        const saved = localStorage.getItem('dl_' + appKey);
        if (saved) {
            const countEl = document.getElementById('dl-' + appKey);
            if (countEl) countEl.textContent = saved;
        }
    });
});