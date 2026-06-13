// Função para carregar os dados salvos com a chave correta do projeto
function carregarFilmes() {
    const filmes = JSON.parse(localStorage.getItem('cinematch_filmes')) || [];
    return filmes;
}

// Função para atualizar o painel superior de estatísticas (Status do Aparelho)
function atualizarEstatisticas(filmes) {
    const totalFilmesEl = document.getElementById('total-filmes');
    const totalMinutosEl = document.getElementById('total-minutos');

    if (totalFilmesEl && totalMinutosEl) {
        totalFilmesEl.textContent = filmes.length;
        
        const somatorioMinutos = filmes.reduce((total, filme) => total + Number(filme.duracao || 0), 0);
        totalMinutosEl.textContent = `${somatorioMinutos} min`;
    }
}

// Função Principal para renderizar a grade de TVs CRT de forma proporcional
function renderizarCatalogo() {
    const listaFilmes = carregarFilmes();
    const gridFilmes = document.getElementById('grid-filmes');

    // Atualiza os contadores do topo
    atualizarEstatisticas(listaFilmes);

    if (!gridFilmes) return;

    // Se não houver filmes salvos na chave cinematch_filmes, exibe o aviso retro
    if (listaFilmes.length === 0) {
        gridFilmes.innerHTML = `
            <div style="text-align: center; width: 100%; padding: 3rem; color: #6272a4; font-family: monospace;">
                [ SEM MÍDIA DETECTADA: INSIRA UM DISCO NO MENU ANTERIOR ]
            </div>
        `;
        return;
    }

    // Limpa a grade para evitar duplicações de elementos
    gridFilmes.innerHTML = '';

    // Injeta cada filme estruturado como um monitor de TV CRT perfeitamente alinhado
    listaFilmes.forEach((filme) => {
    // Tratamento para extrair apenas o ID do YouTube
    let id = filme.youtubeId;
    if (id.includes('v=')) {
        id = id.split('v=')[1].split('&')[0];
    } else if (id.includes('youtu.be/')) {
        id = id.split('youtu.be/')[1];
    }

    // Agora use 'id' na URL do iframe
    const embedUrl = `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&rel=0`;
    
    // ... resto do seu código usando ${id} ...
});

        // Cria o elemento do Card (Gabinete da TV)
        const cardTv = document.createElement('article');
        cardTv.className = 'card';

        cardTv.innerHTML = `
    <div class="tv-bezel">
        <div class="tv-screen">
            <iframe 
                src="https://www.youtube.com/embed/${filme.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${filme.youtubeId}&rel=0" 
                title="${filme.titulo}" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
            </iframe>
            <img class="tv-cover" src="${filme.capaUrl}" alt="Capa de ${filme.titulo}" onerror="this.src='img/dvd.png';">
        </div>
    </div>

    <div class="tv-controls-bar">
        <div class="tv-physical-buttons">
            <span></span><span></span><span></span>
        </div>
        <div class="tv-led"></div>
    </div>

    <div class="card-info">
        <h2>${filme.titulo}</h2>
        <div class="card-meta">${filme.genero} • ${filme.duracao} min</div>
    </div>
    
    <div class="dvd-menu-controls">
        <div class="menu-option highlighted">■ PASSE O MOUSE PARA VER O TRAILER</div>
    </div>
`;

        // Adiciona a TV renderizada à nossa grade principal
        gridFilmes.appendChild(cardTv);
    });
}

// Inicializa a renderização assim que o script carregar
document.addEventListener('DOMContentLoaded', renderizarCatalogo);