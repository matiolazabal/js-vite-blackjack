

/**
 * @param {string} carta
 * @returns {HTMLImageElement} imagen de retorno
 */

export const crearCartaHTML = ( carta ) => {

    if ( !carta ) throw new Error ('carta es un argumento obligatorio');

        const   imgCarta = document.createElement('img'),
                cardSound = new Audio('assets/sounds/card-swap.mp3'); 

        imgCarta.src = `assets/cartas/${ carta }.png`; //3H, JD
        imgCarta.classList.add('carta', 'animate__animated', 'animate__faster', 'animate__slideInDown');
        cardSound.play();
        return imgCarta;

}