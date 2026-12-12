# Dia 4 — Type Conversion & Type Coercion

### 1. Type Conversion
Conversão explícita de um tipo de dado para outro, realizada pelo programador.

```javascript
Number("42");    // 42
String(42);      // "42"
Boolean(1);      // true
```

### 2. Type Coercion
Conversão implícita de tipos realizada automaticamente pelo JavaScript durante operações.

```javascript
"10" + 5; // "105" (concatenação)
"10" - 5; // 5 (conversão para number)
```

### 3. Truthy e Falsy
Valores são classificados como Truthy (`true`) ou Falsy (`false`) quando convertidos para boolean.

**Principais Falsy Values:**
- `false`
- `0`, `-0`, `0n`
- `""` (string vazia)
- `null`
- `undefined`
- `NaN`

**Importante:** Arrays e objetos vazios são Truthy.

```javascript
Boolean([]);     // true
Boolean({});     // true
Boolean("0");    // true
Boolean(0);      // false
Boolean("");     // false
```

### 4. Diferença fundamental

| Conversion | Coercion |
|---|---|
| Explícita | Implícita |
| Solicitada pelo programador | Realizada pelo JavaScript |
| `Number("10")` | `"10" - 5` |
