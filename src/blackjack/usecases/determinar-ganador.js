
/**
 * 
 * @param {number} puntosComputadora 
 * @param {number} puntosMinimos 
 */

export const determinarGanador = ( puntosComputadora, puntosMinimos ) => {

    if (!puntosComputadora || !puntosMinimos) throw new Error ('Los argumentos puntosComputadora y puntosMinimos son requeridos');

    setTimeout(() => {
        if( puntosComputadora === puntosMinimos ) {
            Swal.fire({
                title: 'Nadie gana ;(',
                text: 'Empate',
                icon: 'info',
                confirmButtonText: 'Aceptar'
            });
        } else if ( puntosMinimos > 21 ) {
            Swal.fire({
                title: 'Perdiste',
                text: 'Te pasaste de 21',
                icon: 'error',
                confirmButtonText: 'Aceptar'
            });
        } else if( puntosComputadora > 21 ) {
            Swal.fire({
                title: '¡Ganaste!',
                text: 'La computadora se pasó de 21',
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });
        } else {
            Swal.fire({
                title: 'Perdiste',
                text: 'La computadora gana',
                icon: 'error',
                confirmButtonText: 'Aceptar'
            });
        }
    }, 100 );
}