# Dia 6 — Expressions & Operators

## Conceitos fundamentais
- **Expression:** trecho de código que produz um valor.
- **Statement:** instrução que executa uma ação ou estrutura o programa.
- **Operator:** símbolo ou palavra que realiza uma operação.
- **Operand:** valor ou variável sobre o qual o operador atua.

## Categorias de operadores

| Categoria | Operadores / recursos | Finalidade |
|---|---|---|
| Aritméticos | `+`, `-`, `*`, `/`, `%`, `**`, `++`, `--` | Operações matemáticas |
| Atribuição | `=`, `+=`, `-=`, `*=`, `/=`, `%=`, `**=` | Atribuir ou atualizar valores |
| Comparação | `>`, `<`, `>=`, `<=`, `==`, `===`, `!=`, `!==` | Comparar valores |
| Lógicos | `&&`, `||`, `!` | Combinar ou inverter condições |
| Condicional | `condição ? valor1 : valor2` | Escolher entre duas expressões |
| Bitwise | `&`, `|`, `^`, `~`, `<<`, `>>`, `>>>` | Operar sobre bits |
| String | `+`, `+=` | Concatenar strings |
| BigInt | Operações aritméticas com valores `BigInt` | Trabalhar com inteiros grandes |
| Unários | `typeof`, `!`, `-`, `+`, `++`, `--`, `delete`, `void` | Operar sobre um único operando |
| Vírgula | `,` | Avaliar expressões e retornar a última |

## Diferenças importantes

- `=` atribui um valor; `+=` soma ao valor atual e reatribui.
- `==` permite coerção de tipo; `===` compara sem essa conversão.
- `&&` exige que ambos os operandos sejam truthy para produzir um resultado truthy; `||` produz um resultado truthy quando pelo menos um operando é truthy.
- `!` inverte a avaliação lógica.
- `x++` usa o valor atual e incrementa depois; `++x` incrementa antes de usar o valor.
- O operador ternário retorna a expressão escolhida conforme a condição.
- O operador vírgula avalia todas as expressões e retorna o valor da última.
- `BigInt` e `Number` não podem ser misturados diretamente em operações aritméticas.

## Regras e boas práticas

- A multiplicação tem precedência maior que a adição; parênteses deixam a ordem explícita.
- Operadores lógicos podem usar **short-circuit**: a avaliação pode parar quando o resultado já está determinado.
- Operadores bitwise comuns convertem os valores para inteiros de 32 bits antes da operação.
- Use `===` como padrão de comparação estrita, salvo quando a coerção for intencional.
- Prefira expressões claras; evite encadear incrementos ou ternários desnecessariamente.
