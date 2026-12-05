import React, { useContext } from 'react';
import { ReservaContext } from '../context/ReservaContext';
import TabelaReservas from '../components/TabelaReservas';

/*lista as reservas e permite remover. */
function VagasCadastradas() {
  const { reservas, remover } = useContext(ReservaContext);

  function handleRemover(reserva) {
    if (window.confirm('Deseja remover a reserva da vaga ' + reserva.vaga + '?')) {
      remover(reserva.id);
      console.log('Reserva removida:', reserva);
    }
  }

  return (
    <section className="painel">
      <h2>Vagas cadastradas</h2>
      <p className="dica">Reservas de vagas registradas no condomínio.</p>
      <TabelaReservas reservas={reservas} onRemover={handleRemover} />
    </section>
  );
}

export default VagasCadastradas;
