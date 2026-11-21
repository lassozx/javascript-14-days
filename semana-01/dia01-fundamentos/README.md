# Dia 01 — Fundamentos de JavaScript

## Objetivo

Compreender os fundamentos da linguagem JavaScript, sua história, seus ambientes de execução e o funcionamento das variáveis, escopos e hoisting.

## Conteúdos estudados

- Introdução ao JavaScript
- História e evolução da linguagem
- ECMAScript e suas versões
- Ambientes de execução: navegador e Node.js
- Declaração de variáveis: `var`, `let` e `const`
- Escopo global, de função e de bloco
- Shadowing e Scope Chain
- Hoisting e Temporal Dead Zone (TDZ)

---

## 1. O que é JavaScript?

JavaScript é uma linguagem de programação de alto nível, dinâmica e multiparadigma.

Foi criada inicialmente para adicionar interatividade às páginas web, permitindo que os navegadores executassem instruções de programação.

Atualmente, JavaScript pode ser utilizado tanto no desenvolvimento frontend quanto no backend, além de outras aplicações.

### JavaScript, HTML e CSS

| Tecnologia | Responsabilidade |
|---|---|
| HTML | Estrutura e semântica |
| CSS | Estilização e apresentação |
| JavaScript | Lógica e comportamento |

O JavaScript não depende exclusivamente do navegador para ser executado.

---

## 2. História do JavaScript

O JavaScript foi criado em 1995 por Brendan Eich, enquanto trabalhava na Netscape.

Seu objetivo era permitir maior interatividade nas páginas web.

Inicialmente, a linguagem recebeu nomes como Mocha e LiveScript, até receber o nome JavaScript.

Apesar da semelhança entre os nomes, Java e JavaScript são linguagens independentes.

### ECMAScript

ECMAScript é a especificação que define as características fundamentais da linguagem JavaScript.

Em outras palavras:

- **JavaScript:** linguagem de programação.
- **ECMAScript:** especificação que padroniza a linguagem.

Em 2015, foi publicada a sexta edição do ECMAScript, conhecida como ES6 ou ES2015.

Essa edição introduziu recursos importantes, como:

- `let` e `const`
- Arrow functions
- Classes
- Template literals
- Desestruturação
- Promises
- Módulos

---

## 3. Ambientes de execução

JavaScript precisa de um ambiente apropriado para executar suas instruções.

### Motor JavaScript

O motor JavaScript é responsável por processar e executar o código.

Um exemplo é o **V8**, utilizado pelo Google Chrome e pelo Node.js.

### Node.js

Node.js é um ambiente de execução que permite executar JavaScript fora do navegador.

Ele utiliza o motor V8 e disponibiliza APIs para realizar operações como manipulação de arquivos e comunicação pela rede.

### Executando JavaScript

Crie um arquivo chamado `exemplos.js`:

```javascript
console.log("Hello, World!");
```

Execute utilizando o terminal:

```bash
node exemplos.js
```

Resultado:

```text
Hello, World!
```

---

## 4. Variáveis

Variáveis são identificadores associados a valores durante a execução do programa.

JavaScript oferece três formas principais de declaração:

- `var`
- `let`
- `const`

### var

Permite reatribuição e redeclaração no mesmo escopo.

Possui escopo de função, mas não possui escopo de bloco.

### let

Permite reatribuição, mas não permite redeclaração no mesmo escopo.

Possui escopo de bloco.

### const

Não permite reatribuição nem redeclaração no mesmo escopo.

Exige uma inicialização na própria declaração.

**Observação:** `const` impede a reatribuição da variável, mas não torna automaticamente imutáveis os objetos associados a ela.

### Comparação

| Característica | var | let | const |
|---|---|---|---|
| Reatribuição | Sim | Sim | Não |
| Redeclaração no mesmo escopo | Sim | Não | Não |
| Escopo de bloco | Não | Sim | Sim |
| Escopo de função | Sim | Sim | Sim |

---

## 5. Tipagem dinâmica

JavaScript é uma linguagem dinamicamente tipada.

Isso significa que uma variável declarada normalmente com `let` pode receber valores de diferentes tipos durante a execução.

Exemplo:

```javascript
let valor = 10;

valor = "JavaScript";
```

Os valores possuem tipos, mas a variável não possui um tipo fixo definido em sua declaração.

---

## 6. Escopo de variáveis

Escopo determina onde um identificador pode ser acessado dentro do programa.

### Escopo global

Um identificador declarado no escopo global pode ser acessado em diferentes partes do programa, respeitando as regras do ambiente.

### Escopo de função

Variáveis declaradas dentro de funções não podem ser acessadas diretamente fora delas.

### Escopo de bloco

Variáveis declaradas com `let` e `const` dentro de um bloco `{}` ficam limitadas àquele bloco.

### Shadowing

Shadowing ocorre quando uma variável declarada em um escopo interno possui o mesmo nome de uma variável de um escopo externo.

A variável interna sombreia a externa, sem necessariamente modificar seu valor.

### Scope Chain

Scope Chain é o mecanismo de resolução de identificadores através dos escopos léxicos.

Quando uma variável não é encontrada no escopo atual, o JavaScript procura nos escopos externos acessíveis.

---

## 7. Hoisting

Hoisting é o nome dado ao comportamento relacionado ao processamento das declarações antes da execução das instruções do código.

### Hoisting com var

Variáveis declaradas com `var` são inicializadas com `undefined` durante a preparação de seu escopo.

A atribuição explícita acontece posteriormente, quando a instrução correspondente é executada.

### Hoisting com let e const

Declarações com `let` e `const` também são processadas durante a preparação do escopo.

Entretanto, seus vínculos permanecem não inicializados até o momento apropriado.

O período anterior à inicialização é chamado de **Temporal Dead Zone (TDZ)**.

Tentar acessar uma variável durante a TDZ provoca um `ReferenceError`.

### Diferença fundamental

| Declaração | Antes da inicialização |
|---|---|
| var | Permite leitura de `undefined` |
| let | ReferenceError |
| const | ReferenceError |

---

## 8. Principais aprendizados

Durante o Dia 01, aprendi que:

1. JavaScript não funciona exclusivamente nos navegadores.
2. Node.js é um ambiente de execução, não uma linguagem.
3. ECMAScript é a especificação que padroniza o JavaScript.
4. `var`, `let` e `const` possuem comportamentos diferentes.
5. Declarar uma variável com `var` não significa torná-la global.
6. O escopo determina a visibilidade dos identificadores.
7. Variáveis internas podem sombrear variáveis externas.
8. Hoisting não significa que as atribuições são executadas antecipadamente.
9. `undefined` não é a mesma coisa que um vínculo ainda não inicializado.
10. JavaScript possui tipos de dados, apesar de sua tipagem dinâmica.

---

## 9. Pontos para revisar

Alguns conceitos ainda precisam ser reforçados:

- Diferença entre declaração, inicialização e atribuição.
- Funcionamento do hoisting com `var`.
- Temporal Dead Zone com `let` e `const`.
- Shadowing e resolução de identificadores.
- Diferença entre variáveis locais e externas.

Esses assuntos serão revisitados durante o estudo de funções e closures.

---

## Status

**Dia 01 — Concluído**

**Próximo conteúdo:** Dia 02 — Tipos de Dados.

### Referências

- [MDN — JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
- [JavaScript Roadmap](https://roadmap.sh/javascript)
- [Node.js](https://nodejs.org/)
