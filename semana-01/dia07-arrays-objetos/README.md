# JavaScript — Dia 7: Control Flow

## 1. Conditional Statements

Estruturas utilizadas para controlar decisões na execução do programa.

- `if`: executa um bloco quando a condição é verdadeira.
- `else if`: verifica condições alternativas.
- `else`: executa quando nenhuma condição anterior é satisfeita.
- `switch`: compara uma expressão com diferentes valores utilizando `case`.

```javascript
if (condition) {
    // Código
} else if (anotherCondition) {
    // Código alternativo
} else {
    // Caso contrário
}
```

**switch:** utiliza `case`, `break` e `default`. Sem `break`, pode ocorrer *fall-through*.

## 2. Loops and Iterations

Estruturas utilizadas para repetir blocos de código.

| Estrutura | Característica |
|---|---|
| `for` | Inicialização, condição e atualização na mesma estrutura. |
| `while` | Executa enquanto a condição for verdadeira. |
| `do...while` | Executa pelo menos uma vez antes de verificar a condição. |
| `for...of` | Percorre valores de objetos iteráveis. |
| `for...in` | Percorre propriedades enumeráveis de objetos. |

**Diferença importante:**
- `for...of`: acessa valores.
- `for...in`: acessa chaves/propriedades.

### Controle de iteração

- `break`: encerra completamente o loop.
- `continue`: interrompe a iteração atual e passa para a próxima.

## 3. Exceptional Handling

Mecanismos utilizados para tratar erros durante a execução.

| Elemento | Função |
|---|---|
| `try` | Executa código que pode gerar uma exceção. |
| `catch` | Captura e trata a exceção. |
| `finally` | Executa independentemente da ocorrência de erro. |
| `throw` | Lança uma exceção manualmente. |

### Error Objects

Principais tipos de erro:

- `Error`: erro genérico.
- `SyntaxError`: erro de sintaxe.
- `ReferenceError`: referência inválida.
- `TypeError`: operação incompatível com determinado tipo.
- `RangeError`: valor fora de um intervalo permitido.

## 4. Type Checking e Coercion

Conceitos revisados a partir do Dia 6.

- `typeof`: identifica o tipo de um valor.
- `Number.isNaN()`: verifica se um valor é `NaN`, sem coerção de tipos.
- `===`: compara valor e tipo sem coerção.
- `==`: permite coerção de tipos durante a comparação.

Exemplo:

```javascript
let x = "5";

typeof x;          // "string"
Number.isNaN(x);   // false
x === 5;           // false
x == 5;            // true
```

## 5. Boas Práticas

- Prefira `===` em vez de `==` para evitar coerções inesperadas.
- Utilize `for...of` para percorrer valores iteráveis.
- Utilize `for...in` para percorrer propriedades de objetos.
- Evite loops infinitos, garantindo que suas condições possam se tornar falsas.
- Utilize `try...catch` quando houver possibilidade de exceções que precisam ser tratadas.
- Utilize `throw` para sinalizar condições inválidas.
- Mantenha condições claras e organizadas.
