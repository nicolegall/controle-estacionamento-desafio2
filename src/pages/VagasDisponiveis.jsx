import React, { useContext } from 'react';
import { ReservaContext } from '../context/ReservaContext';
import CartaoVaga from '../components/CartaoVaga';

/* mapa com vagas livres e reservadas. */
function VagasDisponiveis() {
  const { reservas, vagasDisponiveis, totalVagas } = useContext(ReservaContext);

  return (
    <section className="painel">
      <h2>Mapa de vagas</h2>

      <div className="contadores">
        <div className="contador">
          <span className="contador-numero">{reservas.length}</span>
          <span className="contador-rotulo">Reservadas</span>
        </div>
        <div className="contador contador-destaque">
          <span className="contador-numero">{vagasDisponiveis.length}</span>
          <span className="contador-rotulo">Livres</span>
        </div>
        <div className="contador">
          <span className="contador-numero">{totalVagas}</span>
          <span className="contador-rotulo">Total</span>
        </div>
      </div>

      <div className="grupo-vagas">
        <h3 className="grupo-titulo">Vagas disponíveis</h3>
        <p className="dica">Clique em uma vaga disponível para fazer a reserva.</p>
        <div className="grade-vagas">
          {vagasDisponiveis.map((numero) => (
            <CartaoVaga key={numero} numero={numero} />
          ))}
        </div>
        {vagasDisponiveis.length === 0 && (
          <p className="aviso-vazio">Todas as vagas estão reservadas.</p>
        )}
      </div>

      <div className="grupo-vagas">
        <h3 className="grupo-titulo">Vagas reservadas</h3>
        <div className="grade-vagas">
          {reservas.map((reserva) => (
            <CartaoVaga key={reserva.id} numero={reserva.vaga} reserva={reserva} />
          ))}
        </div>
        {reservas.length === 0 && (
          <p className="aviso-vazio">Nenhuma vaga reservada até o momento.</p>
        )}
      </div>
    </section>
  );
}

export default VagasDisponiveis;
