# Dia 2 — JavaScript: Variáveis e Declarações

**Assuntos estudados:**
- Variáveis
- `var`, `let` e `const`
- Inicialização e reatribuição
- Regras de nomenclatura
- Hoisting
- Temporal Dead Zone (TDZ)
- Global Scope
- Function Scope
- Block Scope

---

# Nível 1 — Fundamentos

### Exercício 01 — Conceito de variável

Responda com suas próprias palavras:

1. O que é uma variável?
2. Qual é a finalidade de uma variável em um programa?
3. O que significa declarar uma variável?
4. Qual é a diferença entre declaração e inicialização?
5. O que significa reatribuir uma variável?
6. O que é tipagem dinâmica?
7. JavaScript exige que você declare explicitamente o tipo de uma variável?

# respostas 1
1. uma variavel é uma "caixinha" na memoria que consegue armazenar informações, ela tem tipos de dados e etc
2. serve para varias coisas como por exemplo fazer comparações usando if, case.. controle de laços de repetição, pode servir para carregar dados para diferentes lugares e etc
3. é quando voce cria ela
4. declaração voce só criou ela de acordo com a linguagem, inicialização dela é quando voce atribui um valor pra ela tipo define que agora ela vai valer 12 ou 'teste123'
5. quando voce pega uma variavel que ja tem um valor x e agora atribui um valor y pra ela e agora ela passa a valer y e nao x
6. voce nao precisa declarar qual é o tipo dela, por exemplo voce nao precisa passar um parametro definindo que ela é do tipo inteiro ou booleano, a linguagem que define isso quando voce atribui valor a ela
7. o javascript não, o typescript sim

### Exercício 02 — var, let e const

Explique as diferenças entre as três declarações.

1. Qual permite redeclaração?
2. Qual permite reatribuição?
3. Qual exige inicialização durante a declaração?
4. Quais possuem Block Scope?
5. Qual era a declaração tradicional antes do ES6?
6. Por que geralmente evitamos utilizar `var` em JavaScript moderno?

# respostas 2
1. só var permite redeclaração no MESMO escopo
2. só var e let podem ser reatribuidas, const nao
3. só a const precisa ser iniciada na hora
4. let e const
5. era var
6. porque var vaza de blocos para toda a função ou o escopo global

### Exercício 03 — Identifique os erros

Analise cada declaração e classifique como válida ou inválida. Justifique.

```javascript
var name = "Lucas"; - valida

let age = 17; valida

const country = "Brazil"; valida

let 2numbers = 10; - invalida pq comecou com numero

let first-name = "Lucas"; - invalida pq tem o traço

let user_name = "Lucas"; - invalida pq tem um underline

const = 100; valida

var totalPrice = 150; - valida

let $value = 200; - invalida pq começou com cifrão
```

### Exercício 04 — Nomenclatura

Crie identificadores válidos para representar:

1. Nome de um usuário.
2. Idade de uma pessoa.
3. Preço de um produto.
4. Quantidade de produtos.
5. Estado de autenticação.
6. Nome de uma empresa.
7. Data de nascimento.
8. Saldo de uma conta bancária.

Utilize camelCase sempre que apropriado.
```javascript
1. let userName
2. let userAge
3. let productPrice
4. let amountProduct
5. let authenticationStatus
6. let enterpriseName
7. let dateBirth
8. let accountBalance
```
---

# Nível 2 — Interpretação de código

### Exercício 05 — Identificando valores

Analise o código:

```javascript
let name = "Lucas";
let age = 17;
let country = "Brazil";

console.log(name);
console.log(age);
console.log(country);
```

Responda:

1. Quais são as variáveis declaradas?
R: name, age e country
2. Quais valores estão armazenados?
R: "Lucas", 17 e "Brazil"
3. Quantos valores são do tipo String?
R: 2 valores
4. O que acontecerá se executarmos `console.log(age)`?
R: ele vai imprimir o numero 17 no terminal

### Exercício 06 — Reatribuição

Analise:

```javascript
let score = 10;

score = 20;

score = 30;

console.log(score);
```

1. Qual será o resultado?
R: sera 30
2. Quantas vezes a variável foi inicializada?
R: uma vez
3. Quantas vezes seu valor foi alterado?
R: 2 vezes
4. Por que esse código funciona?
R: porque a variavel let permite a retribuição de valor

### Exercício 07 — Redeclaração

Analise:

```javascript
var number = 10;
var number = 20;

console.log(number);
```

Agora compare com:

```javascript
let number = 10;
let number = 20;

console.log(number);
```

Responda:

1. Qual código funciona?
R: o primeiro
2. Qual código gera erro?
R: o segundo
3. Qual é a diferença entre redeclaração e reatribuição?
R: redeclaração é quando uma variavel com nome x já existe eai voce vai lá e cria denovo uma variavel com o nome x,
reatribuição é quando uma variavel y já tem valor e voce vai la e reatribui, ou seja, muda o valor dela

### Exercício 08 — Const e objetos

Analise:

```javascript
const person = {
    name: "Lucas",
    age: 17
};

person.age = 18;

console.log(person.age);
```

Responda:

1. O código funciona?
R: Sim
2. Por que podemos modificar `age`?
R: porque agente pode mudar atributos de um objeto
3. O que aconteceria se tentássemos executar `person = {}`?
R: eu acredito que isso daria erro ou ia deixar esse objeto vazio
4. Qual é a diferença entre modificar uma propriedade e reatribuir uma variável?
R: modificar é quanto voce tá mechendo em uma coisa que já existe dentro desse objeto const agora reatribuir uma variavel é quando ela já
existe e voce quer mudar a estrutura dela por exemplo

### Exercício 09 — Previsão de resultados

Sem executar o código, determine o resultado:

```javascript
let a = 10;
let b = 20;

a = b;
b = 30;

console.log(a);
console.log(b);
```

Explique o que aconteceu com cada variável.
1. a vale 10 e b 20
2. a agora vale o valor de b, ou seja, agora vale 20
3. b agora passa a valer 30
4. imprime o valor de a, ou seja, imprime 20
5. imprime o valor de b, ou seja, imprime 30

### Exercício 10 — Hoisting com var

Analise:

```javascript
console.log(name);

var name = "Lucas";

console.log(name);
```

Responda:

1. O código gera erro?
2. Qual é o primeiro resultado?
3. Qual é o segundo resultado?
4. Por que isso acontece?
5. Como o JavaScript processa essa declaração?

Respostas
1. sim
2. undefined
3. "Lucas"
4. porque no primeiro 
### Exercício 11 — Hoisting com let

Analise:

```javascript
console.log(age);

let age = 17;
```

1. O código funciona?
2. Qual erro acontece?
3. O que é Temporal Dead Zone?
4. Qual é a diferença entre o comportamento de `var` e `let` nesse exemplo?

### Exercício 12 — Hoisting com const

Analise:

```javascript
console.log(country);

const country = "Brazil";
```

Responda:

1. O código funciona?
2. Qual erro acontece?
3. O comportamento é semelhante ao `let`?
4. Por que isso acontece?

---

# Nível 3 — Escopos

### Exercício 13 — Global Scope

Analise:

```javascript
let name = "Lucas";

function showName() {
    console.log(name);
}

showName();
```

Responda:

1. Qual é o resultado?
2. Por que a função consegue acessar `name`?
3. Onde a variável foi declarada?
4. O que aconteceria se `name` fosse declarada dentro da função?

### Exercício 14 — Function Scope

Analise:

```javascript
function calculate() {
    var result = 100;

    console.log(result);
}

calculate();

console.log(result);
```

Responda:

1. O primeiro `console.log` funciona?
2. O segundo `console.log` funciona?
3. Por que existe essa diferença?
4. Qual é o escopo de `result`?

### Exercício 15 — Block Scope

Analise:

```javascript
if (true) {
    let age = 17;

    console.log(age);
}

console.log(age);
```

Responda:

1. Qual resultado será exibido dentro do bloco?
2. O segundo `console.log` funciona?
3. Por quê?
4. O que aconteceria se utilizássemos `var`?

### Exercício 16 — Comparação de escopos

Analise:

```javascript
if (true) {
    var a = 10;
    let b = 20;
    const c = 30;
}

console.log(a);
console.log(b);
console.log(c);
```

Responda:

1. Qual variável pode ser acessada fora do bloco?
2. Quais variáveis não podem ser acessadas?
3. Por que existe essa diferença?
4. Qual conceito explica esse comportamento?

### Exercício 17 — Escopos aninhados

Analise:

```javascript
let name = "Lucas";

function test() {
    let age = 17;

    if (true) {
        let country = "Brazil";

        console.log(name);
        console.log(age);
        console.log(country);
    }

    console.log(country);
}

test();
```

Responda:

1. Quais variáveis podem ser acessadas dentro do `if`?
2. Por que `country` não pode ser acessada fora do `if`?
3. `name` pode ser acessada dentro da função?
4. `age` pode ser acessada dentro do `if`?
5. Qual é a relação entre escopos externos e internos?

### Exercício 18 — Identificando problemas

Encontre os erros:

```javascript
function registerUser() {
    let username = "Lucas";
}

if (true) {
    const age = 17;
}

console.log(username);
console.log(age);
```

Responda:

1. Quais linhas apresentam problemas?
2. Por que essas variáveis não estão disponíveis?
3. Como você poderia reorganizar o código para resolver o problema?

---

# Nível 4 — Prática de programação

Nesta etapa, escreva códigos próprios. Não basta explicar: implemente as soluções.

### Exercício 19 — Cadastro de usuário

Crie um programa que declare as seguintes variáveis:

- Nome.
- Sobrenome.
- Idade.
- Cidade.
- País.

Depois, exiba todas as informações utilizando `console.log()`.

Requisitos:
- Utilize `const` sempre que possível.
- Utilize nomes em camelCase.
- Utilize valores de tipos diferentes.

### Exercício 20 — Calculadora simples

Crie duas variáveis:

```javascript
let number1 = 20;
let number2 = 10;
```

Depois, calcule:

1. Soma.
2. Subtração.
3. Multiplicação.
4. Divisão.

Armazene os resultados em variáveis diferentes e exiba tudo no console.

### Exercício 21 — Atualização de informações

Crie uma variável chamada `balance` com valor inicial de 1000.

Depois:

1. Adicione 500.
2. Subtraia 200.
3. Adicione 100.
4. Exiba o saldo final.

Utilize `let`.

### Exercício 22 — Const e objetos

Crie um objeto chamado `student` contendo:

- name
- age
- course
- country

Depois:

1. Exiba o objeto.
2. Altere a idade.
3. Altere o curso.
4. Exiba novamente o objeto.

Utilize `const`.

### Exercício 23 — Controle de escopo

Crie um programa que tenha:

1. Uma variável global chamada `userName`.
2. Uma função chamada `showUser`.
3. Uma variável local chamada `userAge`.
4. Um bloco `if` contendo uma variável chamada `userCountry`.

Exiba as variáveis nos locais em que elas podem ser acessadas.

Experimente também acessá-las fora de seus escopos e observe os erros.

### Exercício 24 — Comparando var, let e const

Crie três exemplos diferentes:

1. Um utilizando `var`.
2. Um utilizando `let`.
3. Um utilizando `const`.

Demonstre:
- Declaração.
- Inicialização.
- Reatribuição, quando permitida.
- Tentativa de redeclaração.

Comente no código quais operações são permitidas e quais geram erros.

### Exercício 25 — Sistema de produtos

Crie um pequeno sistema de cadastro de produtos.

Cada produto deverá possuir:

- Nome.
- Preço.
- Quantidade.
- Disponibilidade.

Requisitos:

1. Utilize um objeto.
2. Utilize `const` para declarar o objeto.
3. Modifique a quantidade.
4. Modifique a disponibilidade.
5. Exiba todas as informações.

---

# Nível 5 — Desafios

Os exercícios abaixo exigem que você combine diferentes conceitos.

### Exercício 26 — Análise de escopos

Considere:

```javascript
var globalVariable = "Global";

function firstFunction() {
    let functionVariable = "Function";

    if (true) {
        const blockVariable = "Block";

        console.log(globalVariable);
        console.log(functionVariable);
        console.log(blockVariable);
    }

    console.log(globalVariable);
    console.log(functionVariable);
    console.log(blockVariable);
}

firstFunction();
```

Determine:

1. Quais comandos funcionam?
2. Qual comando gera erro?
3. Por que o erro acontece?
4. Como os escopos estão organizados?

### Exercício 27 — Corrigindo código

O código abaixo possui problemas:

```javascript
const username;

username = "Lucas";

let age = 17;
let age = 18;

var country = "Brazil";
var country = "Spain";

console.log(username);
console.log(age);
console.log(country);
```

Sua tarefa:

1. Identifique todos os erros.
2. Explique cada erro.
3. Corrija o código.
4. Preserve a intenção original de armazenar as três informações.

### Exercício 28 — Previsão de execução

Analise cuidadosamente:

```javascript
var number = 10;

function test() {
    console.log(number);

    var number = 20;

    console.log(number);
}

test();

console.log(number);
```

Responda:

1. Qual é o primeiro resultado?
2. Qual é o segundo resultado?
3. Qual é o terceiro resultado?
4. Por que a variável local não altera a variável global?
5. Como o hoisting influencia a execução?

### Exercício 29 — Desenvolvendo boas práticas

Imagine que você está desenvolvendo um sistema de gerenciamento financeiro.

Crie variáveis para representar:

- Nome do usuário.
- Saldo bancário.
- Quantidade de transações.
- Status da conta.
- Moeda utilizada.

Requisitos:

1. Escolha entre `var`, `let` e `const` adequadamente.
2. Justifique suas escolhas.
3. Utilize camelCase.
4. Simule uma alteração no saldo.
5. Exiba todas as informações.

### Exercício 30 — Desafio final

Desenvolva um programa chamado **User Management System**.

O programa deverá:

1. Declarar informações de um usuário.
2. Utilizar diferentes tipos de variáveis.
3. Criar uma função para exibir os dados.
4. Criar um bloco condicional.
5. Demonstrar o funcionamento dos escopos.
6. Modificar informações utilizando `let`.
7. Utilizar `const` para informações que não precisam ser reatribuídas.
8. Organizar o código com nomes descritivos.

**Objetivo:** demonstrar que você compreendeu os conceitos de variáveis, declarações, nomenclatura e escopos.

---

# Revisão final

Antes de avançar para o Dia 3, verifique se consegue:

- [ ] Explicar o conceito de variável.
- [ ] Diferenciar declaração, inicialização e reatribuição.
- [ ] Explicar as diferenças entre `var`, `let` e `const`.
- [ ] Identificar identificadores inválidos.
- [ ] Explicar o funcionamento do hoisting.
- [ ] Explicar o conceito de Temporal Dead Zone.
- [ ] Diferenciar Global Scope, Function Scope e Block Scope.
- [ ] Identificar erros relacionados a escopos.
- [ ] Desenvolver pequenos programas utilizando variáveis.

---

**Total: 30 exercícios.**

**Critério de conclusão:** conseguir resolver os exercícios sem consultar as respostas, explicar o raciocínio utilizado e implementar os desafios práticos.

Próximo conteúdo: **Dia 3 — Data Types (Tipos de Dados) em JavaScript.**
