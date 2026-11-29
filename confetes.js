
const canvas = document.getElementById("confetes");
const ctx = canvas.getContext("2d");

let particulas = [];

function ajustarCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", ajustarCanvas);
ajustarCanvas();

const cores = ["#ff69b4", "#ff1493", "#ffd700", "#ffffff", "#c084fc"];

function criarConfete() {
    return {
        x: Math.random() * canvas.width,
        y: -20,
        tamanho: Math.random() * 8 + 4,
        velocidade: Math.random() * 3 + 2,
        cor: cores[Math.floor(Math.random() * cores.length)],
        rotacao: Math.random() * 360,
        giro: Math.random() * 8 - 4
    };
}

function animarConfetes() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.12) {
        particulas.push(criarConfete());
    }

    particulas.forEach((p, i) => {
        p.y += p.velocidade;
        p.rotacao += p.giro;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotacao * Math.PI / 180);
        ctx.fillStyle = p.cor;
        ctx.fillRect(-p.tamanho / 2, -p.tamanho / 2, p.tamanho, p.tamanho);
        ctx.restore();

        if (p.y > canvas.height + 20) {
            particulas.splice(i, 1);
        }
    });

    requestAnimationFrame(animarConfetes);
}

animarConfetes();
