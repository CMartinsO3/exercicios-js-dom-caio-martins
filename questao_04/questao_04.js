const cpfValidoRegex = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;


function validarFormulario() {
    const nome = document.getElementById('nome').value.trim();
    const cpf = document.getElementById('cpf').value.trim();
    
    const elementoMensagem = document.getElementById('mensagem');

    elementoMensagem.style.color = 'black';
    elementoMensagem.style.fontSize = 'initial';

    if (!nome || !cpf) {
        
        elementoMensagem.innerText = "Os campos Nome e CPF são obrigatórios.";
        elementoMensagem.style.color = 'red';
        return;
    } 
    
    
    else if (!cpfValidoRegex.test(cpf)) {
        
        elementoMensagem.innerText = "CPF inválido! Use o formato 000.000.000-00.";
        elementoMensagem.style.color = 'red';
        return;
    } 
    

    else {
        elementoMensagem.innerText = "Cadastro validado com sucesso!";
        elementoMensagem.style.color = 'green';
        elementoMensagem.style.fontSize = '24px';
    }
}