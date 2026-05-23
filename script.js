
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const menuIcons = document.querySelectorAll('.menu-icon, .menu-icon2, .menu-icon3');
    menuIcons.forEach(icon => {
        icon.addEventListener('click', (e) => {
            const mobileNav = e.target.closest('.navigation-mobile, .navigation-mobile2, .navigation-mobile3');
            if (mobileNav) {
                const dropdown = mobileNav.querySelector('.dropdown-content, .dropdown-content2, .dropdown-content3');
                if (dropdown) {
                    dropdown.style.display = dropdown.style.display === 'flex' ? 'none' : 'flex';
                }
            }
        });
    });

    // Make "View role" and "Apply now" buttons work
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const text = btn.innerText.trim().toLowerCase();
            if (text.includes('view role') || text.includes('apply now')) {
                window.location.href = 'career-detail.html';
            } else if (text.includes('view all articles')) {
                window.location.href = 'journal.html';
            } else if (text.includes('view open roles')) {
                window.location.href = 'careers.html';
            } else if (text.includes('request a demo') || text.includes('explore')) {
                window.location.href = 'index.html';
            }
        });
    });
});
    
    // Clickable articles
    const articles = document.querySelectorAll('.journal-item, .journal-item-1, .journal-item-2');
    articles.forEach(article => {
        article.style.cursor = 'pointer';
        article.addEventListener('click', () => {
            window.location.href = 'article.html';
        });
    });
