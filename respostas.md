# PL01 · Respostas

## Exercício 3 · Corrigir JSX partido

| # | Erro encontrado | Correcção |
|---|-----------------|-----------|
| 1 | O `return` devolve três elementos soltos (`TS2657: JSX expressions must have one parent element`). Um componente só pode devolver **um** elemento raiz. | Envolver tudo num fragmento `<> ... </>`. |
| 2 | `<img ...>` não está fechada (`TS17008: JSX element 'img' has no corresponding closing tag`). Em JSX todas as tags têm de fechar. | Auto-fechar: `<img src="/favicon.svg" alt="Logo" />`. |
| 3 | Usa `class` em vez de `className` (`TS2322: Property 'class' does not exist ... Did you mean 'className'?`). `class` é palavra reservada em JavaScript. | Trocar para `className="titulo"`. |
| 4 | `nome` aparece como texto literal ("Olá, nome!") e a constante nunca é lida (`TS6133: 'nome' is declared but its value is never read`). | Usar chavetas para mostrar o valor: `Olá, {nome}!`. |

Os erros 3 e 4 só apareceram depois de corrigir os erros 1 e 2, porque os primeiros são erros de sintaxe e o TypeScript pára antes de verificar os tipos.

## Exercício 6 · Caça aos erros de tipo

Previsão: 3 erros. Resultado do build: 3 erros.

| Linha | Código do erro | O que significa, por palavras minhas | Correcção |
|-------|----------------|--------------------------------------|-----------|
| 9 | TS2322 | `preco` foi declarado como `number`, mas recebeu o texto `'49.90'`. | `preco: 49.9` (número, sem aspas). |
| 10 | TS2322 | `emStock` foi declarado como `boolean`, mas recebeu o texto `'sim'`. | `emStock: true`. |
| 18 | TS2345 | `precoComIva` espera um `number`, mas recebeu `produto.nome`, que é uma `string`. | Passar `produto.preco` e formatar com `.toFixed(2)`: `{precoComIva(produto.preco).toFixed(2)} €` → "Teclado: 61.38 €". |

**Porque é que o `npm run dev` continuava a mostrar a página?** Em modo dev o Vite só retira os tipos e transforma o código em JavaScript, sem verificar os tipos; a verificação (`tsc -b`) só corre no `npm run build`.

## Exercício 7

`saudacao('15')` dá o erro `TS2345: Argument of type 'string' is not assignable to parameter of type 'number'`. A chamada foi removida.

## Extras

- "À procura de estágio" só aparece quando `perfil.procuraEstagio` é `true` (`{perfil.procuraEstagio && <p>…</p>}`).
- Se acrescentar um quarto interesse ao objecto, **não aparece** nenhuma etiqueta nova: o JSX só mostra `interesses[0]`, `[1]` e `[2]`, escritos à mão. Com menos de três interesses apareceriam etiquetas vazias. Isto mostra a necessidade do `map`: gerar uma etiqueta por cada elemento do array, seja qual for o tamanho.
- Modo escuro com o prefixo `dark:` (fundo, cartão, textos e etiquetas mudam de cor quando o sistema está em modo escuro).

## git log --oneline

```
b44f1d6 PL01: AI_USAGE.md completo
33c1e6e PL01: git log no respostas.md
e882aca PL01: registo de uso de IA
c6a6aa2 PL01: respostas
1b60ce9 PL01: extras (estágio condicional e modo escuro)
aa9be16 PL01: cartão responsivo
9b3f244 PL01: cartão de perfil
6d81429 PL01: função saudacao
edc4075 PL01: JSX e TypeScript
49617b4 PL01: Tailwind CSS v4
343fc0c PL01: projecto base
```
