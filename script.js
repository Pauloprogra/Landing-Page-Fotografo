// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // =========================================================
    // 1. FUNCIONALIDADE DO MENU HAMBÚRGUER (Responsividade)
    // =========================================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    // Abre/fecha o menu ao clicar no botão
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Fecha o menu ao clicar em qualquer link (útil para mobile)
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Verifica se o menu está aberto antes de tentar fechar
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });


    // =========================================================
    // 2. FUNCIONALIDADE DO MODAL/LIGHTBOX DA GALERIA
    // =========================================================
    const modalOverlay = document.getElementById('imageModal');
    const fullImage = document.getElementById('fullImage');
    const closeButton = document.querySelector('.modal-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    // Abre o Modal
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Pega o caminho da imagem de alta resolução do atributo 'data-full'
            const fullImagePath = item.getAttribute('data-full'); 
            
            // Define o src da imagem dentro do modal
            fullImage.src = fullImagePath; 
            
            // Exibe o modal (usando a classe 'active' para transições, mas 'display: block' no CSS funciona)
            modalOverlay.style.display = 'flex'; 
        });
    });

    // Fecha o Modal ao clicar no X (close button)
    closeButton.addEventListener('click', () => {
        modalOverlay.style.display = 'none';
    });

    // Fecha o Modal ao clicar fora da imagem (no overlay)
    modalOverlay.addEventListener('click', (e) => {
        // Se o clique ocorreu no próprio overlay (e não em seus filhos)
        if (e.target === modalOverlay) {
            modalOverlay.style.display = 'none';
        }
    });

    // Fecha o Modal ao apertar a tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape" && modalOverlay.style.display === 'flex') {
            modalOverlay.style.display = 'none';
        }
    });
});