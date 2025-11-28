
function mudarForma() {
    const elementoForma = document.getElementById('forma');
    const botaoMudarForma = document.getElementById('btn-forma');
    const TEXTO_QUADRADO = "Mudar forma";
    const TEXTO_CIRCULO = "Retornar forma original";
    
    if (botaoMudarForma.innerText === TEXTO_QUADRADO) {
        
        elementoForma.style.borderRadius = '0%';
        botaoMudarForma.innerText = TEXTO_CIRCULO;
        
    } else {
        elementoForma.style.borderRadius = '50%';
        botaoMudarForma.innerText = TEXTO_QUADRADO;
    }
}