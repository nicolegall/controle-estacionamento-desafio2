/* Dados e regras de negócio das reservas de vagas.
 * recebem dados e devolvem dados.
 * Como não existe back-end, os dados ficam num array com reservas fictícias
 * e no localStorage do navegador.
 */

export const TOTAL_VAGAS = 30;
const CHAVE_STORAGE = 'estacionamento-react:reservas';

// Dados fictícios usados na primeira vez que o sistema é aberto
export const RESERVAS_INICIAIS = [
  { id: 1, placa: 'ABC1D23', proprietario: 'Proprietário A', apartamento: 101, bloco: 'A', modelo: 'Hyundai', cor: 'Prata', vaga: 5 },
  { id: 2, placa: 'BRA2E19', proprietario: 'Proprietário B', apartamento: 204, bloco: 'B', modelo: 'Fiat', cor: 'Branco', vaga: 9 },
  { id: 3, placa: 'QWE4567', proprietario: 'Proprietário C', apartamento: 302, bloco: 'A', modelo: 'Nissan', cor: 'Preto', vaga: 24 },
  { id: 4, placa: 'RTY8F90', proprietario: 'Proprietário D', apartamento: 403, bloco: 'C', modelo: 'Honda', cor: 'Vermelho', vaga: 12 }
];

export const BLOCOS = ['A', 'B', 'C', 'D'];

// Formulário em branco (usado no estado inicial e ao limpar)
export const FORMULARIO_VAZIO = {
  placa: '',
  proprietario: '',
  apartamento: '',
  bloco: '',
  modelo: '',
  cor: '',
  vaga: ''
};



// Lê a lista salva no navegador (texto JSON) e converte para array
export function carregarReservas() {
  try {
    const texto = localStorage.getItem(CHAVE_STORAGE);
    const lista = texto ? JSON.parse(texto) : null;
    // Se não houver nada salvo usa os dados fictícios
    return Array.isArray(lista) ? lista : [...RESERVAS_INICIAIS];
  } catch (erro) {
    return [...RESERVAS_INICIAIS];
  }
}

// Converte o array para texto JSON e grava no navegador
export function gravarReservas(lista) {
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(lista));
  } catch (erro) {
    console.warn('Não foi possível gravar no localStorage:', erro);
  }
}


// Ordena as reservas pelo número da vaga (sem alterar o array original)
export function ordenarPorVaga(reservas) {
  return [...reservas].sort((a, b) => a.vaga - b.vaga);
}

// Cria uma nova reserva com id único
export function criarReserva(dados) {
  return { id: Date.now(), ...dados };
}


export function listarTodasAsVagas() {
  const vagas = [];
  for (let numero = 1; numero <= TOTAL_VAGAS; numero++) {
    vagas.push(numero);
  }
  return vagas;
}

// Vagas que não aparecem em nenhuma reserva
export function calcularVagasDisponiveis(reservas) {
  const ocupadas = reservas.map((r) => r.vaga);
  return listarTodasAsVagas().filter((numero) => !ocupadas.includes(numero));
}

// Converte os valores do formulário para o formato da reserva
export function normalizarFormulario(form) {
  return {
    placa: form.placa.toUpperCase().replace(/[^A-Z0-9]/g, ''), // tira espaço e hífen
    proprietario: form.proprietario.trim(),
    apartamento: Number(form.apartamento),
    bloco: form.bloco,
    modelo: form.modelo.trim(),
    cor: form.cor.trim(),
    vaga: Number(form.vaga)
  };
}

// Devolve uma lista de mensagens de erro 
export function validarReserva(dados, reservas) {
  const erros = [];
  const formatoPlaca = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;
  const somenteLetras = /^[\p{L}\s'-]+$/u; // só letras com acento, espaço, hífen e apóstrofo
  const temLetra = /\p{L}/u; // pelo menos uma letra

  if (!formatoPlaca.test(dados.placa)) {
    erros.push('Placa inválida. Use o formato ABC1234 ou ABC1D23.');
  } else if (reservas.some((r) => r.placa === dados.placa)) {
    erros.push('Esta placa já possui uma vaga reservada.');
  }

  if (dados.proprietario.length < 3) {
    erros.push('Informe o nome do proprietário (mínimo de 3 letras).');
  } else if (!somenteLetras.test(dados.proprietario)) {
    erros.push('O nome do proprietário deve conter apenas letras.');
  }

  if (!Number.isInteger(dados.apartamento) || dados.apartamento <= 0) {
    erros.push('Informe um número de apartamento válido.');
  }

  if (!dados.bloco) {
    erros.push('Selecione o bloco.');
  }

  if (!dados.modelo) {
    erros.push('Informe o modelo do veículo.');
  } else if (!temLetra.test(dados.modelo)) {
    erros.push('O modelo do veículo deve conter letras (ex.: Fiat, HB20).');
  }

  if (!dados.cor) {
    erros.push('Informe a cor do veículo.');
  } else if (!somenteLetras.test(dados.cor)) {
    erros.push('A cor do veículo deve conter apenas letras.');
  }

  if (!Number.isInteger(dados.vaga) || dados.vaga < 1 || dados.vaga > TOTAL_VAGAS) {
    erros.push(`Selecione uma vaga entre 1 e ${TOTAL_VAGAS}.`);
  } else if (reservas.some((r) => r.vaga === dados.vaga)) {
    erros.push(`A vaga ${dados.vaga} já está ocupada.`);
  }

  return erros;
}
