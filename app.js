// Array de músicas de exemplo
const musicas = [
    {
        titulo: "Dreams",
        artista: "The Night Collective",
        capa: "https://via.placeholder.com/150/1e1e3f/00b4d8?text=Dreams"
    },
    {
        titulo: "Summer Breeze",
        artista: "Luna & The Waves",
        capa: "https://via.placeholder.com/150/1e1e3f/00b4d8?text=Summer"
    },
    {
        titulo: "Neon Lights",
        artista: "Electric Dreams",
        capa: "https://via.placeholder.com/150/1e1e3f/00b4d8?text=Neon"
    }
];

// Estado do player
let musicaAtual = null;
let isPlaying = false;

// Função para renderizar as músicas na lista
function renderizarMusicas() {
    const container = document.getElementById('lista-de-musicas');
    container.innerHTML = ''; // Limpa o container
    
    musicas.forEach(musica => {
        const card = document.createElement('div');
        card.className = 'musica-card';
        
        card.innerHTML = `
            <img class="capa" src="${musica.capa}" alt="Capa do álbum ${musica.titulo}">
            <div class="meta">
                <div class="titulo">${musica.titulo}</div>
                <div class="artista">${musica.artista}</div>
            </div>
        `;
        
        card.addEventListener('click', () => selecionarMusica(musica));
        container.appendChild(card);
    });
}

// Função para selecionar uma música
function selecionarMusica(musica) {
    musicaAtual = musica;
    document.getElementById('track-title').textContent = musica.titulo;
    document.getElementById('track-artist').textContent = musica.artista;
    
    // Simula início da reprodução
    isPlaying = true;
    atualizarBotaoPlay();
}

// Função para atualizar o botão de play/pause
function atualizarBotaoPlay() {
    const btn = document.getElementById('playPauseBtn');
    btn.textContent = isPlaying ? '⏸️' : '▶️';
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    renderizarMusicas();
    
    // Event listeners para os botões do player
    document.getElementById('playPauseBtn').addEventListener('click', () => {
        if (musicaAtual) {
            isPlaying = !isPlaying;
            atualizarBotaoPlay();
        }
    });

    // Controles de próxima/anterior
    document.getElementById('prevBtn').addEventListener('click', () => {
        if (musicaAtual) {
            const index = musicas.findIndex(m => m.titulo === musicaAtual.titulo);
            const prevIndex = (index - 1 + musicas.length) % musicas.length;
            selecionarMusica(musicas[prevIndex]);
        }
    });

    document.getElementById('nextBtn').addEventListener('click', () => {
        if (musicaAtual) {
            const index = musicas.findIndex(m => m.titulo === musicaAtual.titulo);
            const nextIndex = (index + 1) % musicas.length;
            selecionarMusica(musicas[nextIndex]);
        }
    });

    // Busca de músicas
    const busca = document.getElementById('busca');
    busca.addEventListener('input', (e) => {
        const termo = e.target.value.toLowerCase();
        const musicasFiltradas = musicas.filter(musica => 
            musica.titulo.toLowerCase().includes(termo) || 
            musica.artista.toLowerCase().includes(termo)
        );
        
        const container = document.getElementById('lista-de-musicas');
        container.innerHTML = '';
        
        if (musicasFiltradas.length === 0) {
            container.innerHTML = '<p class="sem-resultados">Nenhuma música encontrada</p>';
            return;
        }
        
        musicasFiltradas.forEach(musica => {
            const card = document.createElement('div');
            card.className = 'musica-card';
            
            card.innerHTML = `
                <img class="capa" src="${musica.capa}" alt="Capa do álbum ${musica.titulo}">
                <div class="meta">
                    <div class="titulo">${musica.titulo}</div>
                    <div class="artista">${musica.artista}</div>
                </div>
            `;
            
            card.addEventListener('click', () => selecionarMusica(musica));
            container.appendChild(card);
        });
    });
});
