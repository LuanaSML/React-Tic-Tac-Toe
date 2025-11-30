# Jogo da Velha (Tic-Tac-Toe) em React

Um jogo interativo de Jogo da Velha desenvolvido com React.

## Objetivo

Criar um jogo interativo de Jogo da Velha usando React, aplicando os principais conceitos:

- Componentes funcionais
- Props
- Estado (useState)
- "Lifting State Up"

## Como Executar

### Pré-requisitos

- Node.js instalado (versão 14 ou superior)
- npm ou yarn

## Resultado Esperado

- O tabuleiro exibe 9 quadrados
- Cada clique alterna entre "X" e "O"
- O jogo mostra qual jogador é o próximo ou quem venceu
- O histórico do jogo é exibido e permite "time travel"

## Referência

Este projeto é baseado no tutorial oficial do React:

- [React - Jogo da Velha (Tic Tac Toe)](https://react.dev/learn/tutorial-tic-tac-toe)

## Estrutura do Projeto

```
jogo-da-velha/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Square.js
│   │   ├── Board.js
│   │   └── Game.js
│   ├── styles/
│   │   ├── Square.css
│   │   ├── Board.css
│   │   └── Game.css
│   ├── utils/
│   │   └── gameLogic.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Tecnologias Utilizadas

- React 18.2.0
- ReactDOM 18.2.0
- React Scripts 5.0.1
- HTML5
- CSS3

**Desenvolvido como exercício prático de React da faculdade**
