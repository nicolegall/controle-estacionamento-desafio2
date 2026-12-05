import React from 'react';
import { Link } from 'react-router-dom';

/* Vaga livre é um Link que abre o cadastro já com a vaga escolhida.
 * Vaga reservada: mostra a placa e o apartamento. */
function CartaoVaga(props) {
  const reserva = props.reserva;

  if (!reserva) {
    return (
      <Link to={'/cadastro?vaga=' + props.numero} className="vaga vaga-livre">
        <strong>Vaga {props.numero}</strong>
        <span>Disponível · reservar</span>
      </Link>
    );
  }

  return (
    <div className="vaga vaga-reservada">
      <strong>Vaga {reserva.vaga}</strong>
      <span>{reserva.placa}</span>
      <span>Apto {reserva.apartamento} · Bloco {reserva.bloco}</span>
    </div>
  );
}

export default CartaoVaga;
