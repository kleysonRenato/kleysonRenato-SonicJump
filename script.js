const sonic = document.querySelector('.sonic');
const obstacle = document.querySelector('.obstacle');
const counter = document.querySelector('.score');
const restartButton = document.querySelector('.restart-button');
const instruções = document.querySelector('.instruções');
const iniciar = document.querySelector('.start-button');

let count = 0;
let scoreInterval;
let loop;

// Função de instrução
const instruçãoJogo = () => {
    alert("Use a tecla de espaço para pular!");
}

// Função para pular
const jump = () => {
    if (!sonic.classList.contains('jump')) {
        sonic.classList.add('jump');
        setTimeout(() => {
            sonic.classList.remove('jump');
        }, 500);
    }
}

// Função para iniciar o jogo
const iniciarJogo = () => {
    instruções.style.display = 'none';
    iniciar.style.display = 'none';
    obstacle.style.animation = 'obstacle-animation 1.5s infinite linear';
    instruçãoJogo();

    // Inicia o contador de pontos
    scoreInterval = setInterval(() => {
        count++;
        counter.innerHTML = `Score: ${count}`;
    }, 200);

    // Inicia o loop de colisão
    loop = setInterval(() => {
        const obstaclePosition = obstacle.offsetLeft;
        const sonicPosition = parseInt(getComputedStyle(sonic).bottom);

        if (obstaclePosition < 120 && sonicPosition < 80) {

            // Para o loop e o contador
            clearInterval(loop);
            clearInterval(scoreInterval);

            // Para o obstáculo
            obstacle.style.animation = 'none';
            obstacle.style.left = `${obstaclePosition}px`;
            obstacle.style.display = 'none';

            // Troca a imagem do Sonic para "morreu"
            sonic.src = './images/sonic_over.png';
            sonic.style.width = '100px';
            sonic.style.marginLeft = '50px';

            // Mostra a pontuação final com pequeno atraso
            setTimeout(() => {
                counter.innerHTML = `Final Score: ${count}`;
            }, 200);

            // Mostra o botão de restart
            restartButton.style.display = 'block';
            restartButton.addEventListener('click', () => {
                location.reload();
            });
        }
    }, 100);
}

iniciar.addEventListener('click', iniciarJogo);

// Detecta a tecla para pular
document.addEventListener('keydown', jump);
