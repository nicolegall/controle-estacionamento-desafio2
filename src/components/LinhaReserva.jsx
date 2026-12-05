import React from 'react';

/* Uma linha da tabela. Recebe a reserva e a função de remover */
function LinhaReserva(props) {
  const reserva = props.reserva;

  return (
    <tr>
      <td>{reserva.vaga}</td>
      <td>{reserva.placa}</td>
      <td>{reserva.proprietario}</td>
      <td>{reserva.apartamento}</td>
      <td>{reserva.bloco}</td>
      <td>{reserva.modelo}</td>
      <td>{reserva.cor}</td>
      <td>
        <button type="button" className="btn btn-remover" onClick={() => props.onRemover(reserva)}>
          Remover
        </button>
      </td>
    </tr>
  );
}

export default LinhaReserva;
