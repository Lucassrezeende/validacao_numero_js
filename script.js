const form = document.getElementById('form-validacao');
const campoA = document.getElementById('campoA');
const campoB = document.getElementById('campoB');
const mensagem = document.getElementById('mensagem');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const valorA = Number(campoA.value);
    const valorB = Number(campoB.value);

    if (valorB > valorA) {
        mensagem.textContent = 'Formulário válido: o número B é maior que o número A.';
        mensagem.className = 'mensagem sucesso';
    } else {
        mensagem.textContent = 'Formulário inválido: o número B deve ser maior que o número A.';
        mensagem.className = 'mensagem erro';
    }
});
