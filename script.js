
const professores = [
    {
        nome: "Angel (Melhor Vascaína do mundo!)",
        mensagem: "Obrigado por fazer parte da nossa caminhada e por cada ensinamento compartilhado!"
    },
    {
        nome: "Simone (Amamos fofocar com você!)",
        mensagem: "Seu carinho, dedicação e ensinamentos fizeram a diferença!"
    },
    {
        nome: "Luna (Fofuxa e querida por toda a turma!)",
        mensagem: "Cada ensinamento seu foi especial e essencial. Obrigado por contribuir com nossa evolução!"
    },
    {
        nome: "Luciana (A melhor cientista do mundo)",
        mensagem: "Obrigada por cada aprendizado, pela paciência e dedicação!"
    },
    {
        nome: "Bruno (Give your jumps com a nossa turma no ano que vem!)",
        mensagem: "Obrigado por sua orientação e por acreditar no nosso potencial!"
    },
    {
        nome: "Thiago (Nosso filósofo favorito!)",
        mensagem: "Obrigado por compartilhar seu conhecimento e tornar nossa caminhada ainda mais especial!"
    },
    {
        nome: "Felipe (Você torna a história mil vezes mais divertida!)",
        mensagem: "Cada aula deixou um aprendizado e cada ensinamento ficará guardado com carinho!"
    },
    {
        nome: "Nelson (Administração se tornou mais interessante e divertida com você!)",
        mensagem: "Obrigado por sua dedicação e por todos os conhecimentos que levaremos para a vida!"
    },
    {
        nome: "Max (amamos navegar e movimentar conhecimentos com você!)",
        mensagem: "Seu trabalho fez parte da nossa evolução. Obrigado por acreditar no nosso potencial!"
    },
    {
        nome: "Alessandro (Salve logístico! Amamos você, Alessandro!)",
        mensagem: "Os ensinamentos passam, mas as marcas que bons professores deixam permanecem para sempre!"
    },
    {
        nome: "Nathalia (A nossa mitrocondria favorita!)",
        mensagem: "Obrigada por cada momento de aprendizado, carinho e dedicação. Você fez parte da nossa história!"
    },
    {
        nome: "Suelen (Qualquer fórmula se torna moleza quando você ensina!)",
        mensagem: "Obrigado por transformar os desafios em aprendizados e tornar a matemática mais fácil!"
    },
    {
        nome: "Thulyo (Já estamos ansiosos para o próximo jogo da Seleção com você!)",
        mensagem: "Obrigada por nos proporcionar momentos de felicidade e por sempre liberar a quadra para a melhor Seleção do CEFET!"
    },
    {
        nome: "Renato (Você fez a palavra Sweep ter um novo significado para a nossa turma!)",
        mensagem: "Obrigada por ter se dedicado em nos ensinar e por toda a compreensão e paciência que teve com a nossa turma!"
    }
];

document.addEventListener("DOMContentLoaded", function () {
    const grade = document.getElementById("grade-professores");

    if (!grade) {
        console.error("Área das cartinhas não encontrada!");
        return;
    }

    grade.innerHTML = "";

    professores.forEach(function (professor) {
        const cartao = document.createElement("article");
        cartao.className = "teacher-card";

        const partes = professor.nome.match(/^(.*?)\s*\((.*?)\)$/);

        const nome = partes ? partes[1] : professor.nome;
        const apelido = partes ? partes[2] : "";

        cartao.innerHTML = `
            <div class="card-heart">♡</div>
            <h3>${nome}</h3>
            ${apelido ? `<div class="apelido-professor">${apelido}</div>` : ""}
            <p>${professor.mensagem}</p>
        `;

        grade.appendChild(cartao);
    });
});
