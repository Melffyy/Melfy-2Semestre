// Seleciona as colunas
const emAberto = document.querySelectorAll('.column')[0]; // primeira coluna
const emPreparo = document.querySelectorAll('.column')[1]; // segunda coluna
const emEntrega = document.querySelectorAll('.column')[2]; // terceira coluna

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


