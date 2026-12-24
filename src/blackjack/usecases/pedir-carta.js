
/**
 * Esta funcion pide una carta del deck
 * @param {Array<string>} deck es un arreglo de string
 * @returns {string} retorna una carta
 */

export const pedirCarta = ( deck ) => {

    if ( !deck || deck.length === 0 ) {
        throw new Error ('No hay cartas en el deck');
    }
    const carta = deck.pop();
    return carta;
}
