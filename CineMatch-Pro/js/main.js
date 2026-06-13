class Filme {
    constructor(titulo, duracao, genero, capaUrl, youtubeId) {
        this.titulo = titulo;
        this.duracao = duracao;
        this.genero = genero;
        this.capaUrl = capaUrl;
        this.youtubeId = youtubeId;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-cadastro');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const novoFilme = new Filme(
                document.getElementById('titulo').value,
                document.getElementById('duracao').value,
                document.getElementById('genero').value,
                document.getElementById('capaUrl').value,
                document.getElementById('youtubeId').value
            );

            const registros = localStorage.getItem('cinematch_filmes');
            const listaFilmes = registros ? JSON.parse(registros) : [];
            listaFilmes.push(novoFilme);

            localStorage.setItem('cinematch_filmes', JSON.stringify(listaFilmes));
            form.reset();
            alert('Disco gravado com sucesso no leitor!');
        });
    }

    inicializarDvdScreensaver();
});

function inicializarDvdScreensaver() {
    const box = document.getElementById('dvd-box');
    const disc = document.getElementById('dvd-disc');
    
    if (!box || !disc) return;

    let posX = Math.random() * 30;
    let posY = Math.random() * 30;
    let velX = 2;
    let velY = 2;
    let grausRotacao = 0;
    let matizCor = 0;

    function atualizarFisicaMovimento() {
        const boxLargura = box.clientWidth;
        const boxAltura = box.clientHeight;
        const discTamanho = disc.clientWidth;

        posX += velX;
        posY += velY;
        grausRotacao += 1.5;

        if (posX + discTamanho >= boxLargura || posX <= 0) {
            velX = -velX;
            matizCor = (matizCor + 60) % 360;
        }

        if (posY + discTamanho >= boxAltura || posY <= 0) {
            velY = -velY;
            matizCor = (matizCor + 60) % 360;
        }

        disc.style.transform = `translate3d(${posX}px, ${posY}px, 0) rotate(${grausRotacao}deg)`;
        disc.style.filter = `hue-rotate(${matizCor}deg) drop-shadow(0 0 6px rgba(255,255,255,0.3))`;

        requestAnimationFrame(atualizarFisicaMovimento);
    }

    disc.onload = () => { requestAnimationFrame(atualizarFisicaMovimento); };
    if (disc.complete) { requestAnimationFrame(atualizarFisicaMovimento); }
}