function inserirTitulo() {
    const campoDeEntrada = document.getElementById('txt-titulo');
    const novoTitulo = campoDeEntrada.value;
    const elementoTitulo = document.getElementById('titulo');
    elementoTitulo.innerText = novoTitulo;
    elementoTitulo.style.color = 'blue';
}  