// Seleciona as colunas
const emAberto = document.querySelectorAll('.column')[0]; // primeira coluna
const emPreparo = document.querySelectorAll('.column')[1]; // segunda coluna
const emEntrega = document.querySelectorAll('.column')[2]; // terceira coluna

localStorage.setItem("tokenLoja", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NSwicm9sZSI6ImxvamEiLCJpYXQiOjE3NjI0Mjc3OTR9.o8tAt4R0Jng0OzyFC6rBpKR0KbvJpB2Evj7U1h1-xig")

console.log(localStorage)
document.addEventListener('DOMContentLoaded', async () =>{
    try{
        const pedidos = await fetch("https://melfy-backend-production.up.railway.app/pedidos", {
    method: "GET",
    headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + localStorage.getItem("tokenLoja")
    },
    });
    console.log(await pedidos.json());
    }catch(err){
        console.log(err)
    }
})

// Função para mover card
function moverCard(card, destino) {
    destino.appendChild(card);
}

// Event listener para todos os botões
document.addEventListener('click', (e) => {
    const btn = e.target.closest('button'); // garante que é um botão
    if (!btn) return;

    const card = btn.closest('.card');
    if (!card) return;

    // Em aberto → Em preparo
    if (btn.classList.contains('accept')) {
        moverCardComAnimacao(card, emPreparo);
        // altera botão: remove aceitar/recusar e adiciona Liberar entrega e Cancelar
        const buttonsDiv = card.querySelector('.buttons');
        buttonsDiv.innerHTML = `
            <button class="deliver">Liberar entrega</button>
            <button class="cancel">Cancelar</button>
        `;
    }

    // Em preparo → Em entrega
    else if (btn.classList.contains('deliver') && card.parentElement === emPreparo) {
        moverCardComAnimacao(card, emEntrega);
        // altera botão: apenas Finalizar pedido
        const buttonsDiv = card.querySelector('.buttons');
        buttonsDiv.innerHTML = `
            <button class="finalize">Finalizar pedido</button>
        `;
    }

    // Em entrega → Finalizar pedido
    else if (btn.classList.contains('finalize')) {
        removerCardComAnimacao(card); // remove card da tela
    }

    // Recusar ou Cancelar
    else if (btn.classList.contains('reject') || btn.classList.contains('cancel')) {
        removerCardComAnimacao(card);
    }
})
function removerCardComAnimacao(card) {
    card.classList.add('animar-saida'); 

    setTimeout(() => {
        card.remove(); 
    }, 300); 
}

function moverCardComAnimacao(card, destino) {
    // animação de saída
    card.classList.add('animar-saida');

    // espera a animação terminar
    setTimeout(() => {
        card.classList.remove('animar-saida');
        card.classList.add('animar-entrada');
        
        destino.appendChild(card); // move o card

        // ativa a entrada após alguns milissegundos
        requestAnimationFrame(() => {
            card.classList.add('animar-ativo');
        });

        setTimeout(() => {
            card.classList.remove('animar-entrada', 'animar-ativo');
        }, 300);
    }, 200); 
}
;


