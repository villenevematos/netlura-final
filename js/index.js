console.log("Olá, mundo!");

// Armazenar perfil ativo no localStorage ao clicar
document.addEventListener('DOMContentLoaded', () => {
    const profileLinks = document.querySelectorAll('.profile');

    profileLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            // Não previne o default para permitir a navegação
            const figure = link.querySelector('figure');
            if (figure) {
                const img = figure.querySelector('img');
                const figcaption = figure.querySelector('figcaption');

                if (img && figcaption) {
                    const nome = figcaption.textContent;
                    const imagem = img.src;

                    localStorage.setItem('perfilAtivoNome', nome);
                    localStorage.setItem('perfilAtivoImagem', imagem);
                }
            }
        });
    });
});