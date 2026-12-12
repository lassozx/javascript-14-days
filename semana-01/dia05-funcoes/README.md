# Dia 5 — Equality Comparisons

### Operadores de igualdade

- `==` (Loose Equality): compara valores permitindo conversão automática de tipos (*Type Coercion*).
- `===` (Strict Equality): compara valores e tipos, sem conversão automática.
- `Object.is()`: compara dois valores utilizando o algoritmo SameValue.

### Particularidades do Object.is()

- `Object.is(NaN, NaN)` → `true`.
- `Object.is(0, -0)` → `false`.

### Boas práticas

Prefira `===` em comparações convencionais para evitar resultados inesperados causados pela coerção de tipos.

**Conceitos-chave:** Equality, Strict Equality, Loose Equality, Type Coercion e SameValue.
