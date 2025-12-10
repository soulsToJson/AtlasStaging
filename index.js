document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sidebar Navigation Active State
    const navItems = document.querySelectorAll('.menu-group li');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // 2. Filter Buttons Toggle
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // 3. Join Button Interaction (Changes state)
    const joinButtons = document.querySelectorAll('.btn-sm-join');
    joinButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.innerText === "Join") {
                this.innerText = "Joined";
                this.style.backgroundColor = "#10b981"; // Success Green
                this.style.color = "white";
                this.style.borderColor = "#10b981";
                this.style.cursor = "default";
            }
        });
    });

    // 4. Search Functionality (Real-time Filter)
    const searchInput = document.getElementById('searchInput');
    const newsCards = document.querySelectorAll('.news-card');

    searchInput.addEventListener('keyup', (e) => {
        const term = e.target.value.toLowerCase();

        newsCards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            const badge = card.querySelector('.badge').innerText.toLowerCase();
            
            if (title.includes(term) || badge.includes(term)) {
                card.style.display = "block"; // Reset to grid default
            } else {
                card.style.display = "none";
            }
        });
    });
});