document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formReserva');
    const mensagem = document.getElementById('mensagemConfirmacao');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nome = document.getElementById('nome').value;
            const servico = document.getElementById('servico').value;

            // Exibe a mensagem de sucesso
            mensagem.style.display = 'block';
            mensagem.innerHTML = `Obrigado, ${nome}! Sua reserva para ${servico} foi enviada.`;

            // Limpa o formulário
            form.reset();
            
            alert("Reserva enviada com sucesso!");
        });
    }
});