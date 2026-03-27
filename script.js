// Funcionalidade de Dark e Light Mode

// Detecta o tema preferido do usuário
const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Obtém o tema salvo no localStorage ou usa o padrão do sistema
const currentTheme = localStorage.getItem('theme') || (prefersDarkMode ? 'dark' : 'light');

// Aplica o tema ao carregar a página
document.documentElement.setAttribute('data-theme', currentTheme);

// Seleciona o botão de toggle
const themeToggle = document.getElementById('theme-toggle');

// Função para trocar o tema
function toggleTheme() {
    const htmlElement = document.documentElement;
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Atualiza o atributo data-theme
    htmlElement.setAttribute('data-theme', newTheme);
    
    // Salva a preferência no localStorage
    localStorage.setItem('theme', newTheme);
    
    // Atualiza o texto do botão
    updateThemeButtonText(newTheme);
}

// Função para atualizar o texto do botão
function updateThemeButtonText(theme) {
    if (themeToggle) {
        themeToggle.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
        themeToggle.setAttribute('aria-label', `Mudar para ${theme === 'dark' ? 'light' : 'dark'} mode`);
    }
}

// Adiciona listener ao botão
if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
    
    // Define o texto inicial do botão
    updateThemeButtonText(currentTheme);
}
