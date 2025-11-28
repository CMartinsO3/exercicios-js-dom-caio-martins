function cadastrarUsuario() {
    const nome = document.getElementById('nome').value;
    const dataNasc = document.getElementById('dataNasc').value;
    const rua = document.getElementById('rua').value;
    const numero = document.getElementById('numero').value;
    const cidade = document.getElementById('cidade').value;
    const uf = document.getElementById('uf').value;

    let dataFormatada = dataNasc;
    if (dataNasc) {
        const partesData = dataNasc.split('-'); 
        if (partesData.length === 3) {
            dataFormatada = `${partesData[2]}/${partesData[1]}/${partesData[0]}`;
        }
    }

    const fraseResultado = `${nome} nasceu no dia ${dataFormatada} e mora na rua ${rua}, número ${numero}, na cidade ${cidade} do estado ${uf}.`;

    const elementoResultado = document.getElementById('resultado');
    elementoResultado.innerText = fraseResultado;

    elementoResultado.style.color = 'green';
    elementoResultado.style.fontSize = '24px';
}