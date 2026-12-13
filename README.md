# Painel Agro

Painel com a produção agrícola do Norte e Nordeste (feijão, mandioca, milho, soja, arroz e cana), usando dados públicos do IBGE. Mostra a produção de cada estado, a variação em relação ao ano anterior e a participação do estado no total.

Feito com React, React Router e Tailwind.

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
├── components/   # Button, Card, Header, Footer, Layout…
├── pages/        # Home, Culturas, About
├── services/     # chamadas à API (api.js, ibge.js)
├── contexts/     # tema claro/escuro
└── hooks/
```

## Qual a importância de separar `pages`, `components` e `services`?

Num projeto pequeno dá para jogar tudo num arquivo só, mas conforme ele cresce isso vira bagunça: cada mudança mexe em vários lugares ao mesmo tempo e fica difícil achar o que quebrou.

Separando, cada pasta tem uma função clara. As **pages** são as telas, cada uma ligada a uma rota, e só montam o que vai aparecer. Os **components** são as peças reutilizáveis, como o botão e o card, que não sabem nada de rota nem de API; se eu mudo o visual do `Button`, ele muda no app inteiro de uma vez. E os **services** guardam tudo o que fala com a API: se o endereço ou o formato da resposta mudar, eu corrijo num lugar só e as páginas nem percebem.

No fim, o código fica mais fácil de ler, de reaproveitar e de manter, e outra pessoa consegue entrar no projeto e se achar rápido.
