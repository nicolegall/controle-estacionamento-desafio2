import React from 'react';
import { NavLink } from 'react-router-dom';

/* O NavLink coloca a classe "ativo" no link da página atual.
 * "exact" faz o link "/" ficar ativo só na página inicial. */
function MenuLateral() {
  return (
    <aside className="lateral">
      <h1 className="marca">Estacionamento</h1>
      <nav>
        <ul className="menu">
          <li><NavLink exact to="/" activeClassName="ativo">Vagas cadastradas</NavLink></li>
          <li><NavLink to="/vagas" activeClassName="ativo">Vagas disponíveis</NavLink></li>
          <li><NavLink to="/cadastro" activeClassName="ativo">Nova reserva</NavLink></li>
        </ul>
      </nav>
    </aside>
  );
}

export default MenuLateral;
