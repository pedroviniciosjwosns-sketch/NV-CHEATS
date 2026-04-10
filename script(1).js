document.addEventListener('DOMContentLoaded', () => {
    const buyButtons = document.querySelectorAll('.btn-buy');

    buyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const product = button.parentElement.querySelector('h3').innerText;
            alert(`Você selecionou: ${product}\nRedirecionando para o pagamento da NV CHEATS...`);
        });
    });

    // Efeito simples de scroll suave nos links do menu
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const section = document.querySelector(this.getAttribute('href'));
            section.scrollIntoView({ behavior: 'smooth' });
        });
    });
});


