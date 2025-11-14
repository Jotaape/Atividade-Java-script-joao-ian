
document.getElementById("saudacao").innerText = "🎉 Bem-vindo(a)! Login realizado com sucesso.";


document.getElementById("botao-acao").innerText = "Mudar o visual da página";


document.getElementById("botao-acao").onclick = function() {
    const cores = ["#f2f2f2", "#ffeaa7", "#a29bfe", "#81ecec", "#fab1a0", "#dfe6e9"];
    const corAtual = document.body.style.backgroundColor;
    let novaCor = cores[Math.floor(Math.random() * cores.length)];
    
    
    while (novaCor === corAtual) {
        novaCor = cores[Math.floor(Math.random() * cores.length)];
    }
    
    document.body.style.backgroundColor = novaCor;
};
