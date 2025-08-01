const form = document.getElementById('numeros');
    const mensagemSucesso = `Correto! Valor é A é menor que o B!`
    const mensagemErro = `Invalido! O valor A é maior que o B!`

form.addEventListener ('submit' , function(e){
    e.preventDefault();
    verificar();


});

function verificar(){
    let campoA = document.getElementById('campoA');
    let num1 = Number(campoA.value);
    let campoB = document.getElementById('campoB');
    let num2 = Number(campoB.value);

    if (num1 > num2){
        const containerMensagemErro = document.querySelector('.error-message');
        containerMensagemErro.innerHTML = mensagemErro;
        containerMensagemErro.style.display = 'block';

    } else{
        const containerMensagemSucesso = document.querySelector('.success-message');
        containerMensagemSucesso.innerHTML = mensagemSucesso;
        containerMensagemSucesso.style.display = 'block';

        campoA.value = '';
        campoB.value = '';
    }
}