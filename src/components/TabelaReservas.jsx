import React from 'react';
import LinhaReserva from './LinhaReserva';

/* cria uma <LinhaReserva> para cada item com .map().
 * A "key" ajuda o React a saber qual linha mudou. */
function TabelaReservas(props) {
  return (
    <div>
      <div className="tabela-container">
        <table>
          <thead>
            <tr>
              <th>Vaga</th>
              <th>Placa</th>
              <th>Proprietário</th>
              <th>Apto</th>
              <th>Bloco</th>
              <th>Modelo</th>
              <th>Cor</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {props.reservas.map((reserva) => (
              <LinhaReserva key={reserva.id} reserva={reserva} onRemover={props.onRemover} />
            ))}
          </tbody>
        </table>
      </div>

      {props.reservas.length === 0 && (
        <p className="aviso-vazio">Nenhuma vaga cadastrada até o momento.</p>
      )}
    </div>
  );
}

export default TabelaReservas;
