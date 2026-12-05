import React from 'react';
import { HashRouter, Switch, Route } from 'react-router-dom';
import { ReservaProvider } from './context/ReservaContext';
import MenuLateral from './components/MenuLateral';
import VagasCadastradas from './pages/VagasCadastradas';
import VagasDisponiveis from './pages/VagasDisponiveis';
import CadastroReserva from './pages/CadastroReserva';
import NaoEncontrada from './pages/NaoEncontrada';
/*Rotas
 *   /    index.html
 *   /vagas    vagas.html
 *   /cadastro  cadastro.html
 *
 * HashRouter funciona igual ao BrowserRouter, mas os endereços
 * ficam com #/. Assim o site não dá erro 404 ao atualizar
 * a página no GitHub Pages. */
function App() {
  return (
    <ReservaProvider>
      <HashRouter>
        <div className="app">
          <MenuLateral />

          <div className="parte-principal">
            <main className="conteudo">
              <Switch>
                <Route exact path="/" component={VagasCadastradas} />
                <Route path="/vagas" component={VagasDisponiveis} />
                <Route path="/cadastro" component={CadastroReserva} />
                <Route component={NaoEncontrada} />
              </Switch>
            </main>
          </div>
        </div>
      </HashRouter>
    </ReservaProvider>
  );
}

export default App;
