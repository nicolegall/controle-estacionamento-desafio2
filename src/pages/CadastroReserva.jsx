import React, { useContext } from 'react';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { ReservaContext } from '../context/ReservaContext';
import FormReserva from '../components/FormReserva';

/* Quando a pessoa clica numa vaga livre no mapa, o endereço vem com ?vaga=7
 * e o select já abre com essa vaga. */
function CadastroReserva() {
  const { salvar, vagasDisponiveis } = useContext(ReservaContext);
  const history = useHistory();
  const location = useLocation();


  const parametros = new URLSearchParams(location.search);
  const vagaDaUrl = Number(parametros.get('vaga'));

  // Só usa a vaga do endereço se ela estiver livre
  let vagaInicial = '';
  if (vagasDisponiveis.includes(vagaDaUrl)) {
    vagaInicial = String(vagaDaUrl);
  }

  function handleSalvar(valores) {
    const erros = salvar(valores);

    if (erros.length === 0) {
      alert('Reserva cadastrada com sucesso!');
      history.replace('/cadastro'); 
    }

    return erros;
  }

  return (
    <section className="painel painel-formulario">
      <Link to="/vagas" className="voltar">&larr; Voltar ao mapa de vagas</Link>
      <h2>Cadastro de reserva de vaga</h2>
      <p className="dica">Preencha todos os campos e clique em Salvar.</p>

      {/* key: quando a vaga escolhida muda, o formulário começa de novo com ela */}
      <FormReserva
        key={vagaInicial}
        vagasDisponiveis={vagasDisponiveis}
        vagaInicial={vagaInicial}
        onSalvar={handleSalvar}
      />
    </section>
  );
}

export default CadastroReserva;
