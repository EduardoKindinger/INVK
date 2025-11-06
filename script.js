/**
 * script.js
 * Funcionalidade para a barra de pesquisa da InVk
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Seleciona o campo de input usando seu ID
    const searchInput = document.getElementById('search-input');
    // 2. Seleciona o botão de busca usando seu ID
    const searchButton = document.getElementById('search-button');

    // Verifica se os elementos foram encontrados antes de adicionar listeners
    if (!searchInput || !searchButton) {
        console.error("Erro: Elementos de busca (input ou button) não encontrados no HTML.");
        return;
    }

    /**
     * Função que executa a busca e redireciona para tenis.html
     */
    function performSearch() {
        // Pega o valor, remove espaços em branco no início e fim
        const searchTerm = searchInput.value.trim();

        if (searchTerm) {
            // Codifica o termo de busca para ser seguro na URL (importante!)
            const encodedTerm = encodeURIComponent(searchTerm);
            
            // Constrói a URL de destino com o termo de busca (query string)
            // Exemplo: tenis.html?q=Nike+Air
            const targetUrl = `tenis.html?q=${encodedTerm}`;
            
            // REDIRECIONAMENTO: Joga o usuário para a página de tênis
            window.location.href = targetUrl; 
            
        } else {
            // Feedback visual: Opcional, mas útil
            searchInput.focus(); // Coloca o foco no campo
            alert('Por favor, digite o nome de um tênis ou marca para buscar.');
        }
    }

    // Evento de clique no botão "🔍"
    searchButton.addEventListener('click', (event) => {
        // Usa type="button" no HTML, então o preventDefault() é opcional, mas boa prática
        event.preventDefault(); 
        performSearch();
    });

    // Evento da tecla "Enter" no campo de input
    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault(); // Impede o envio de formulário
            performSearch();
        }
    });

});
/**
 * script.js
 * Lógica do Carrinho, Snackbar e Busca para a página tenis.html
 */

// Estado global do carrinho, lido do armazenamento local (localStorage)
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// --- Funções do Carrinho e Snackbar ---

/**
 * Exibe a notificação (Snackbar) com uma mensagem.
 * @param {string} message - A mensagem a ser exibida.
 */
function showSnackbar(message) {
    const snackbar = document.getElementById("snackbar");
    if (!snackbar) return; // Garante que o elemento existe

    document.getElementById("snackbar-message").innerText = message;
    snackbar.className = "snackbar show";

    // Esconde a notificação após 3 segundos
    setTimeout(function(){ snackbar.className = snackbar.className.replace("show", ""); }, 3000);
}

/**
 * Adiciona um produto ao carrinho e atualiza a contagem.
 * Esta função é chamada diretamente pelos botões 'Comprar' no HTML.
 * @param {string} name - Nome do produto.
 * @param {number} price - Preço do produto.
 */
function addToCart(name, price) {
    // Adiciona o novo item
    cart.push({ name, price: price });
    // Salva o carrinho atualizado no armazenamento local
    localStorage.setItem("cart", JSON.stringify(cart));
    // Atualiza o contador visual
    document.getElementById("cart-count").innerText = cart.length;
    
    showSnackbar(`${name} adicionado! 🎉`);
}

/**
 * Redireciona o usuário para a página de carrinho/finalização.
 */
function goToCart() {
    window.location.href = "finalizarpedido.html";
}

// --- Funções de Busca ---

/**
 * Executa a busca: redireciona para a mesma página com o termo na URL.
 */
function performSearch() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.trim();

    if (searchTerm) {
        const encodedTerm = encodeURIComponent(searchTerm);
        // Redireciona para tenis.html?q=termo
        window.location.href = `tenis.html?q=${encodedTerm}`; 
        
    } else {
        alert('Por favor, digite o nome de um tênis ou marca para buscar.');
    }
}

/**
 * Configura os event listeners para a barra de pesquisa.
 */
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');

    // Verifica a existência dos elementos
    if (searchInput && searchButton) {
        // Evento de clique no botão "🔍"
        searchButton.addEventListener('click', (event) => {
            event.preventDefault(); 
            performSearch();
        });

        // Evento da tecla "Enter" no campo de input
        searchInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault(); 
                performSearch();
            }
        });
    }
}

/**
 * Processa o termo de busca na URL e filtra os produtos.
 */
function processQueryAndFilter() {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    const resultsTitle = document.getElementById('results-title');
    const productsGrid = document.querySelector('.products-grid');

    if (query) {
        resultsTitle.innerText = `Resultados da Busca por "${query}"`;
        
        const cards = document.querySelectorAll('.product-card');
        let foundProducts = 0;
        const lowerCaseQuery = query.toLowerCase();

        cards.forEach(card => {
            const productName = card.querySelector('h3').innerText.toLowerCase();
            
            if (productName.includes(lowerCaseQuery)) {
                card.style.display = 'block'; // Mostra o card
                foundProducts++;
            } else {
                card.style.display = 'none'; // Esconde o card
            }
        });
        
        if (foundProducts === 0) {
             // Exibe mensagem de erro se nada for encontrado
             productsGrid.innerHTML = `
                <p style="grid-column: 1 / -1; text-align: center; padding: 50px 0; font-size: 1.2em; color: #666;">
                    Nenhum tênis encontrado para a busca: <strong>"${query}"</strong>. 
                    Tente outros termos ou <a href="tenis.html" style="color: var(--accent-color); font-weight: 600;">veja todos os produtos</a>.
                </p>
             `;
        }

    } else {
        // Se não houver termo de busca, exibe o título padrão
        resultsTitle.innerText = "Tênis em Destaque";
    }
}

// --- Inicialização Principal ---
// Executa quando a página e o DOM estiverem completamente carregados
document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializa o contador de carrinho no cabeçalho
    const cartCountElement = document.getElementById("cart-count");
    if (cartCountElement) {
        cartCountElement.innerText = cart.length;
    }
    
    // 2. Inicializa a funcionalidade de busca
    initializeSearch();
    
    // 3. Processa a URL para filtrar os produtos, se houver uma busca
    processQueryAndFilter();
});