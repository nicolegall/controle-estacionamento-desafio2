# Controle de Estacionamento com React - Desafio 2

**Desenvolvimento Web**\
Análise e Desenvolvimento de Sistemas\
Unisenai/SC\
Grupo: 17

Desafio 2: Controle de estacionamento com React

Front-end de um sistema de controle de estacionamento para condomínio, refeito com React.
O visual e as regras continuam os mesmos. O que muda é a forma de construir, usando componentes, estado e rotas.


## Telas (rotas)

- **`/` - Vagas cadastradas:** tabela de reservas com botão Remover (no desafio 1 era o `index.html`).
- **`/vagas` - Vagas disponíveis:** mapa das 30 vagas e contadores (no desafio 1 era o `vagas.html`).
- **`/cadastro` - Nova reserva:** formulário de cadastro (no desafio 1 era o `cadastro.html`).

## Critérios do desafio

- **Todas as telas em React:** ficam na pasta `src/pages/`.
- **Componentização:** os componentes ficam em `src/components/`: `MenuLateral`, `TabelaReservas`, `LinhaReserva`, `CartaoVaga` e `FormReserva`.
- **Gerenciamento de estado:** `useState` guarda as reservas e os campos do formulário, `useEffect` grava os dados no localStorage e `useContext` compartilha as reservas entre as páginas.
- **Rotas para navegação:** definidas em `src/App.jsx` com React Router (`Switch`, `Route`, `NavLink` e `Link`).
- **Métodos listar, salvar e remover:** ficam em `src/context/ReservaContext.jsx`.
- **Padrão de projeto:** MVVM (explicado abaixo).
- **Ao salvar, `console.log` e pop-up:** o `console.log` está no `ReservaContext.jsx` e o pop-up (`alert`) no `CadastroReserva.jsx`.

## Padrão de projeto: MVVM

```text
src/
├── models/
│   └── reservaModel.js        ← MODEL: dados fictícios, localStorage e regras (validação, vagas livres)
├── context/
│   └── ReservaContext.jsx     ← VIEWMODEL: estado das reservas + listar(), salvar(), remover()
├── components/                ← VIEW: partes reutilizáveis da tela
│   ├── MenuLateral.jsx
│   ├── TabelaReservas.jsx
│   ├── LinhaReserva.jsx
│   ├── CartaoVaga.jsx
│   └── FormReserva.jsx
├── pages/                     ← VIEW: uma página por rota
│   ├── VagasCadastradas.jsx
│   ├── VagasDisponiveis.jsx
│   ├── CadastroReserva.jsx
│   └── NaoEncontrada.jsx
├── styles/
│   └── style.css              ← o mesmo CSS do desafio 1
├── App.jsx                    ← menu + rotas
└── main.jsx                   ← ponto de entrada
```

- **Model**: funções JavaScript comuns, sem React. Recebem dados e devolvem dados.
- **ViewModel**: o `ReservaProvider` guarda a lista de reservas no estado e oferece `salvar` e `remover`.
  As páginas acessam com `useContext(ReservaContext)`.
- **View**: componentes e páginas desenham a tela e chamam os métodos do ViewModel.

**Como funciona um cadastro:** o usuário preenche o `FormReserva` (cada campo fica no `useState`) → clica em
Salvar → a página chama `salvar()` → o Model valida os dados → se estiver tudo certo, a reserva entra na lista
com `setReservas` → o React atualiza a tabela e o mapa sozinho → aparecem o `console.log` e o pop-up.

## Como executar

Pré-requisito: ter o [Node.js](https://nodejs.org) 18 ou mais recente instalado.

1. **Baixe o projeto.** (ou`git clone` e o link do repositório).
2. **Abra um terminal dentro da pasta do projeto** 
3. **Instale as dependências** (só na primeira vez):
   ```bash
   npm install
   ```
4. **Rode o projeto:**
   ```bash
   npm run dev
   ```
5. **Abra no navegador** o endereço que aparece no terminal (normalmente `http://localhost:5173`).
6. **Para ver o `console.log`**, aperte F12 no navegador e abra a aba **Console**.
7. **Para parar**, aperte **Ctrl + C** no terminal.

   ## Acesso pelo link
   O projeto também pode ser acessado via link: https://nicolegall.github.io/controle-estacionamento-desafio2/#/

## Tecnologias

- React 18
- React Router 5 (mesma versão da apostila)
- Vite (para rodar e gerar o projeto; o `create-react-app`  foi descontinuado)
- CSS3 
