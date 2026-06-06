let originalHeaderContent = null;

function showSection(event, sectionId) {
    if (event) {
        event.preventDefault();
    }

    const target = document.getElementById(sectionId);
    const header = document.querySelector('header');
    // hide header background when showing a section
    if (header) {
        header.classList.add('no-bg');
    }

    if (target && header) {
        const headerContent = header.querySelector('.header-content');
        if (headerContent) {
            if (!originalHeaderContent) {
                originalHeaderContent = headerContent.innerHTML;
            }
            headerContent.classList.add('fading');
            setTimeout(() => {
                headerContent.innerHTML = target.innerHTML;
                headerContent.classList.remove('fading');
            }, 350);
        }
        header.classList.remove('hidden-section');
    }
}

function showHome(event) {
    if (event) {
        event.preventDefault();
    }

    const header = document.querySelector('header');
    const headerContent = header ? header.querySelector('.header-content') : null;
    if (header && headerContent && originalHeaderContent) {
        headerContent.classList.add('fading');
        setTimeout(() => {
            headerContent.innerHTML = originalHeaderContent;
            headerContent.classList.remove('fading');
        }, 350);
       

    }

    // restore header background when returning home
    if (header) {
        header.classList.remove('no-bg');
    }
}



// Simple lightbox for homepage gallery
function ensureLightbox() {
    let lb = document.querySelector('.lightbox');
    if (!lb) {
        lb = document.createElement('div');
        lb.className = 'lightbox';
        lb.innerHTML = '<button class="close-btn">×</button><img src="" alt="">';
        document.body.appendChild(lb);
        lb.querySelector('.close-btn').addEventListener('click', () => lb.classList.remove('show'));
        lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('show'); });
    }
    return lb;
}

document.addEventListener('click', function(e) {
    const target = e.target;
    if (target && target.classList && target.classList.contains('home-thumb')) {
        e.preventDefault();
        const anchor = target.closest('a');
        const src = anchor ? anchor.href : target.src;
        const lb = ensureLightbox();
        lb.querySelector('img').src = src;
        lb.classList.add('show');
    }
});

// Show footer only when scrolled to bottom
function checkFooterVisibility() {
    const footer = document.querySelector('.site-footer');
    if (!footer) return;
    const scrollBottom = window.innerHeight + window.scrollY;
    const docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    // show when user reaches within 8px of the bottom
    if (scrollBottom >= docHeight - 8) {
        footer.classList.add('show');
    } else {
        footer.classList.remove('show');
    }
}


let footerRaf = null;
window.addEventListener('scrolldown', () => {
    if (footerRaf)AnimationFrame(footerRaf);
    footerRaf = AnimationFrame(checkFooterVisibility);
});
window.addEventListener('resize', checkFooterVisibility);
// initial check
document.addEventListener('DOMContentLoaded', checkFooterVisibility);
