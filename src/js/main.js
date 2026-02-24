// ═══════════════════════════════════════════════════════════
// MAIN.JS - INTERATIVIDADE DA LANDING PAGE
// ═══════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
    console.log('Landing Page O Rei Leão carregada com sucesso!');

    // Adicionar evento ao botão do hero
    const heroButton = document.querySelector('.hero__button');
    if (heroButton) {
        heroButton.addEventListener('click', function() {
            alert('Redirecionando para o Disney+...');
            // window.open('https://www.disneyplus.com', '_blank');
        });
    }

    // Adicionar efeito de scroll suave aos links de navegação
    const navLinks = document.querySelectorAll('.header__nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Adicionar animação aos cards do elenco
    const elencoCards = document.querySelectorAll('.elenco__card');
    elencoCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeInUp 0.6s ease-out forwards';
    });

    // Adicionar animação aos cards de assista
    const assistaCards = document.querySelectorAll('.assista__card');
    assistaCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeInUp 0.6s ease-out forwards';
    });

    console.log('Scripts inicializados com sucesso!');
});
