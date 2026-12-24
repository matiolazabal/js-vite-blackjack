
import { pedirCarta, valorCarta, crearCartaHTML, determinarGanador } from "./";

/**
 * Turno de la computadora
 * @param {number} puntosMinimos que la computadora necesita para ganar
 * @param {HTMLElement} puntosHTML elemento HTML para mostrar los puntos
 * @param {HTMLElement} divCartasComputadora elemento HTML para mostrar las cartas
 * @param {Array<string>} deck 
 */

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const turnoComputadora = async ( puntosMinimos, puntosHTML, divCartasComputadora, deck = [] ) => {

    if (!puntosMinimos) throw new Error ('puntosMinimos son necesarios');
    if (!puntosHTML) throw new Error ('puntosHTML es necesario');

    let puntosComputadora = 0;

    do {
        const carta = pedirCarta( deck );

        puntosComputadora = puntosComputadora + valorCarta( carta );
        puntosHTML.innerText = puntosComputadora;

        const imgCarta = crearCartaHTML( carta );
        divCartasComputadora.append( imgCarta );

        if( puntosMinimos > 21 ) break;
        await esperar(350);

    } while(  (puntosComputadora < puntosMinimos)  && (puntosMinimos <= 21 ) );

    determinarGanador( puntosComputadora, puntosMinimos );
}