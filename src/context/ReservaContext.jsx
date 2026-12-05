/* o viewmodel guarda o estado das reservas e oferece os métodos
 * listar, salvar e remover para as telas.
 *
 * Hooks:
 *  createContext / useContext compartilha as reservas entre as páginas
 *  useState lista de reservas (quando muda, o react refaz a tela)
 *  useEffect grava no localStorage sempre que a lista muda
 */
import React, { createContext, useState, useEffect } from 'react';
import {
  carregarReservas,
  gravarReservas,
  ordenarPorVaga,
  criarReserva,
  calcularVagasDisponiveis,
  normalizarFormulario,
  validarReserva,
  TOTAL_VAGAS
} from '../models/reservaModel';

export const ReservaContext = createContext();

export function ReservaProvider(props) {
  // Começa com o que estiver salvo no navegador 
  const [reservas, setReservas] = useState(carregarReservas());

  // Sempre que a lista mudar, grava no localStorage
  useEffect(() => {
    gravarReservas(reservas);
  }, [reservas]);

  // reservas ordenadas pelo número da vaga
  function listar() {
    return ordenarPorVaga(reservas);
  }

  // valida os dados do formulário e, se estiver tudo certo,
  // adiciona a nova reserva. Devolve a lista de erros.
  function salvar(valoresFormulario) {
    const dados = normalizarFormulario(valoresFormulario);
    const erros = validarReserva(dados, reservas);

    if (erros.length === 0) {
      const novaReserva = criarReserva(dados);
      setReservas([...reservas, novaReserva]); // cria uma lista nova (não usar push)
      console.log('Reserva cadastrada:', novaReserva);
    }

    return erros;
  }

  // cria uma lista nova sem a reserva com esse id
  function remover(id) {
    setReservas(reservas.filter((reserva) => reserva.id !== id));
  }

  return (
    <ReservaContext.Provider
      value={{
        reservas: listar(),
        vagasDisponiveis: calcularVagasDisponiveis(reservas),
        totalVagas: TOTAL_VAGAS,
        salvar,
        remover
      }}
    >
      {props.children}
    </ReservaContext.Provider>
  );
}
