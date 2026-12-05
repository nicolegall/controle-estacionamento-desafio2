import React, { useState } from 'react';
import { BLOCOS, FORMULARIO_VAZIO } from '../models/reservaModel';

/* cada campo guarda seu valor no estado (useState)
 */
function FormReserva(props) {
  const [valores, setValores] = useState({ ...FORMULARIO_VAZIO, vaga: props.vagaInicial });
  const [erros, setErros] = useState([]);


  function handleChange(evento) {
    setValores({ ...valores, [evento.target.name]: evento.target.value });
  }

  function handleSubmit(evento) {
    evento.preventDefault(); // não deixa a página recarregar

    const errosEncontrados = props.onSalvar(valores);
    setErros(errosEncontrados);

    if (errosEncontrados.length === 0) {
      setValores(FORMULARIO_VAZIO);
    }
  }

  function handleLimpar() {
    setValores(FORMULARIO_VAZIO);
    setErros([]);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {erros.length > 0 && (
        <div className="caixa-erros" role="alert">
          <ul>
            {erros.map((mensagem) => (
              <li key={mensagem}>{mensagem}</li>
            ))}
          </ul>
        </div>
      )}

      <fieldset>
        <legend>Veículo</legend>
        <div className="grupo-campos">
          <div className="campo">
            <label htmlFor="placa">Placa do veículo</label>
            <input type="text" id="placa" name="placa" maxLength={8} placeholder="Ex.: ABC1D23"
              value={valores.placa} onChange={handleChange} />
          </div>
          <div className="campo">
            <label htmlFor="modelo">Modelo do veículo</label>
            <input type="text" id="modelo" name="modelo" placeholder="Ex.: Fiat"
              value={valores.modelo} onChange={handleChange} />
          </div>
          <div className="campo">
            <label htmlFor="cor">Cor do veículo</label>
            <input type="text" id="cor" name="cor" placeholder="Ex.: Branco"
              value={valores.cor} onChange={handleChange} />
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend>Proprietário</legend>
        <div className="grupo-campos">
          <div className="campo campo-largo">
            <label htmlFor="proprietario">Nome do proprietário</label>
            <input type="text" id="proprietario" name="proprietario" placeholder="Nome completo"
              value={valores.proprietario} onChange={handleChange} />
          </div>
          <div className="campo">
            <label htmlFor="apartamento">Número do apartamento</label>
            <input type="number" id="apartamento" name="apartamento" min="1" placeholder="Ex.: 101"
              value={valores.apartamento} onChange={handleChange} />
          </div>
          <div className="campo">
            <label htmlFor="bloco">Bloco do apartamento</label>
            <select id="bloco" name="bloco" value={valores.bloco} onChange={handleChange}>
              <option value="">Selecione...</option>
              {BLOCOS.map((bloco) => (
                <option key={bloco} value={bloco}>Bloco {bloco}</option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend>Vaga</legend>
        <div className="grupo-campos">
          <div className="campo">
            <label htmlFor="vaga">Número da vaga</label>
            <select id="vaga" name="vaga" value={valores.vaga} onChange={handleChange}>
              <option value="">Selecione a vaga...</option>
              {props.vagasDisponiveis.map((numero) => (
                <option key={numero} value={String(numero)}>Vaga {numero}</option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      <div className="acoes">
        <button type="button" className="btn btn-secundario" onClick={handleLimpar}>Limpar</button>
        <button type="submit" className="btn btn-primario">Salvar</button>
      </div>
    </form>
  );
}

export default FormReserva;
