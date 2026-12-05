import React from 'react';
import { Link } from 'react-router-dom';

/* Aparece quando o endereço não corresponde a nenhuma rota. */
function NaoEncontrada() {
  return (
    <section className="painel">
      <h2>Página não encontrada</h2>
      <p className="dica">O endereço acessado não existe.</p>
      <Link to="/" className="voltar">&larr; Voltar para as vagas cadastradas</Link>
    </section>
  );
}

export default NaoEncontrada;
