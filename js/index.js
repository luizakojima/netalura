// Salva o perfil ativo em localStorage: nome e caminho da imagem
// Usado para exibir o perfil na página de catálogos

document.addEventListener('DOMContentLoaded', () => {
    const perfilLinks = document.querySelectorAll('.perfil');

    perfilLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Encontrar o elemento de nome e a imagem dentro do perfil clicado
            const item = link.closest('.item-perfil');
            
            const nomeEl = item.querySelector('.nome-perfil');
            const imgEl = item.querySelector('img');
            
            let imgSrc = imgEl ? imgEl.getAttribute('src') : '';
            const nome = nomeEl ? nomeEl.textContent : '';
            
            // Ajusta o caminho da imagem para funcionar a partir de catalogo/
            if (imgSrc && !imgSrc.startsWith('http') && !imgSrc.startsWith('/') && !imgSrc.startsWith('..')) {
                imgSrc = '../' + imgSrc;
            }
            
            try {
                // Grava valores no localStorage do navegador
                localStorage.setItem('perfilAtivoNome', nome);
                localStorage.setItem('perfilAtivoImagem', imgSrc);
            } catch(e) {
                console.warn('Não foi possível salvar o perfil ativo no localStorage', e);
            }
        });
    });
});
