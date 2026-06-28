const btnThemeToggle = document.getElementById('theme-toggle');

btnThemeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
});

const formContato = document.getElementById('form-contato');

formContato.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }

    if (!emailRegex.test(email)) {
        alert('Por favor, insira um e-mail válido (ex: usuario@dominio.com).');
        return;
    }

    alert('Mensagem enviada com sucesso! Obrigado pelo contato, ' + nome + '.');

    formContato.reset();
});