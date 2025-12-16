document.getElementById('calcola-risultato').addEventListener('click', function() {
    
    const domande = document.querySelectorAll('.domanda');
    // 1. Inizializza il conteggio per ogni risultato possibile
    let punteggi = {
        'Ariel': 0,
        'Belle': 0,
        'Cenerentola': 0,
        'Mulan': 0,
        'Biancaneve': 0,
    }
    // Aggiungi qui gli altri nomi di principesse che hai usato...

    // 2. Itera su tutte le domande
    domande.forEach(domanda => {
        const nomeDomanda = domanda.querySelector('input[type="radio"]').name;
        const rispostaSelezionata = document.querySelector(`input[name="${nomeDomanda}"]:checked`);
        
        if (rispostaSelezionata) {
            const valoreRisposta = rispostaSelezionata.value; 
            
            // Ogni volta che una risposta corrisponde a un nome, aggiunge 1 punto a quella Principessa.
            if (punteggi.hasOwnProperty(valoreRisposta)) {
                punteggi[valoreRisposta]++; 
            }
        }
    });

    // 3. Trova il risultato con il punteggio più alto
    let principessaFinale = '';
    let maxPunteggio = -1;

    // *** CORREZIONE: Usare la variabile punteggi invece di conteggio ***
    for (const [principessa, punteggio] of Object.entries(punteggi)) { 
        if (punteggio > maxPunteggio) {
            maxPunteggio = punteggio;
            principessaFinale = principessa;
        } 
        // Non è necessario gestire i pareggi esplicitamente per ora
    }
    
    // Se non è stata selezionata nessuna risposta (maxPunteggio rimane -1 o 0)
    if (maxPunteggio <= 0) {
         principessaFinale = "Amica"; // Risultato di default se non si risponde
         document.getElementById('descrizione-risultato').textContent = "Non hai risposto a tutte le domande! Sei un'amica fantastica per tutti.";
    }

  // 4. Mostra il risultato
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('risultato').style.display = 'block';
    
    document.getElementById('principessa-nome').textContent = principessaFinale;
    if (maxPunteggio > 0) {
        document.getElementById('descrizione-risultato').textContent = getDescrizione(principessaFinale);
    }
});

// Funzione per assegnare una descrizione ad ogni risultato
function getDescrizione(nome) {
    switch(nome) {
        case 'Ariel':
            return "sei una persona che cerca il pesce come ragione di vita";
        case 'Belle':
            return "sei un po' malata e ti piacciono i cazzi grossi e pelosi";
        case 'Cenerentola':
            return " ti fai prendere troppo per il culo e sconfiggi i tuoi demoni con il cazzo dei fregni";
        case 'Mulan':
            return "sei un trans che vuole solo trompare le donnine";
        case 'Biancaneve':
            return "hai un fetish per i nani e hai la mamma puttana";
        default:
            return "Non abbiamo trovato un match perfetto, ma sei unica!";
    }
}