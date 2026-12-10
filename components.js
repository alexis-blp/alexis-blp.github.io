(function() {
 var saved = localStorage.getItem('theme');
 if (saved) document.documentElement.setAttribute('data-theme', saved);
})();

document.addEventListener('click', function(e) {
 if (e.target.id === 'theme-toggle') {
 var current = document.documentElement.getAttribute('data-theme') || 'dark';
 var next = current === 'dark' ? 'light' : 'dark';
 document.documentElement.setAttribute('data-theme', next);
 localStorage.setItem('theme', next);
 e.target.textContent = next === 'dark' ? '🌙' : '☀️';
 }
});

class SiteHeader extends HTMLElement {
 connectedCallback() {
 this.innerHTML = '<header><div class="header-content"><div class="header-text"><h1>Alexis Bogard</h1><p class="subtitle">Administrateur Infrastructures, Systèmes &amp; Réseaux</p></div><div class="header-contact"><a href="https://www.linkedin.com/in/alexis-bogard/" target="_blank" rel="noopener">linkedin.com/in/alexis-bogard</a></div></div></header>';
 }
}

class SiteNav extends HTMLElement {
 connectedCallback() {
 var path = location.pathname.split('/').pop() || 'index.html';
 var items = [
 ['index.html', 'Profil'],
 ['experiences.html', 'Expériences'],
 ['competences.html', 'Compétences'],
 ['softskills.html', 'Savoir-être'],
 ['portfolio.html', 'Projets']
 ];
 var html = '';
 for (var i = 0; i < items.length; i++) {
 var cls = items[i][0] === path ? ' class="active"' : '';
 html += '<a href="' + items[i][0] + '"' + cls + '>' + items[i][1] + '</a>';
 }
 var contactCls = path === 'contact.html' ? 'contact-btn active' : 'contact-btn';
 html += '<a href="contact.html" class="' + contactCls + '">Contact</a>';
 var theme = document.documentElement.getAttribute('data-theme') || 'dark';
 html += '<button id="theme-toggle" aria-label="Changer de thème">' + (theme === 'dark' ? '🌙' : '☀️') + '</button>';
 this.innerHTML = '<nav><div class="nav-inner">' + html + '</div></nav>';
 }
}

class SiteFooter extends HTMLElement {
 connectedCallback() {
 this.innerHTML = '<footer><p>&copy; ' + new Date().getFullYear() + ' Alexis Bogard — Administrateur Infrastructures, Systèmes &amp; Réseaux</p><p class="footer-credit">Design inspiré du template de <a href="https://github.com/Fuulks" target="_blank" rel="noopener">Frederico Spinelli</a>, utilisé avec son accord.</p></footer>';
 }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-nav', SiteNav);
customElements.define('site-footer', SiteFooter);

if (!CSS.supports || !CSS.supports('animation-timeline', 'view()')) {
 var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
 if (!prefersReduced.matches) {
 var observer = new IntersectionObserver(function(entries) {
 entries.forEach(function(entry) {
 if (entry.isIntersecting) {
 entry.target.classList.add('visible');
 observer.unobserve(entry.target);
 }
 });
 }, { threshold: 0.1 });
 document.querySelectorAll('.reveal-on-scroll').forEach(function(el) { observer.observe(el); });
 } else {
 document.querySelectorAll('.reveal-on-scroll').forEach(function(el) {
 el.style.opacity = '1';
 el.style.transform = 'none';
 });
 }
}

document.addEventListener('mousemove', function(e) {
 document.body.style.setProperty('--mx', e.clientX + 'px');
 document.body.style.setProperty('--my', e.clientY + 'px');
});
