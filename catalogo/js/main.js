import { categories, getCategoriesForProfile } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    // Recupera perfil ativo do localStorage (setado na página inicial)
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        // Atualiza elementos da navbar com os dados do perfil salvo
        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    // Seleciona categorias para o perfil ativo (fallback para default)
    const categoriesToShow = getCategoriesForProfile(nomePerfil);

    // Renderiza os carrosséis de categorias na página de catálogo
    const container = document.getElementById('main-content');
    
    if (container) {
        categoriesToShow.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
