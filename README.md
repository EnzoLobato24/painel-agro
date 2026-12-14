# Painel Agro

Painel com a produção agrícola do Norte e Nordeste (feijão, mandioca, milho, soja, arroz e cana), usando dados públicos do IBGE. Mostra a produção de cada estado, a variação em relação ao ano anterior e a participação do estado no total.

**Acesse:** https://painel-agro.netlify.app

## Telas

### Desktop

![Início no computador](docs/prints/desktop-inicio.png)

![Culturas no computador, tema escuro](docs/prints/desktop-culturas-escuro.png)

### Celular

<p>
  <img src="docs/prints/mobile-inicio.png" alt="Início no celular" width="260">
  <img src="docs/prints/mobile-culturas.png" alt="Culturas no celular" width="260">
</p>

## Tecnologias

React, React Router, Tailwind CSS, Vite, Context API (tema claro/escuro) e a API pública de dados do IBGE.

## Como rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de produção
npm run lint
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

## Qual o impacto de ter um projeto documentado e publicado no portfólio? Por que o README é a primeira coisa que um recrutador lê?

Um projeto publicado mostra que eu consigo levar uma ideia até o fim, e não só escrever trechos de código. Quem avalia não precisa baixar nada nem acreditar na minha palavra: abre o link, usa o app e vê funcionando. A documentação completa isso, porque mostra que eu sei explicar o que fiz e que pensei em quem vai pegar o projeto depois.

O README é lido primeiro porque é o que aparece assim que se abre o repositório. Um recrutador costuma ter pouco tempo e muitos candidatos, então antes de olhar o código ele quer saber o que é o projeto, com que foi feito e onde dá para testar. Se isso está claro, a chance de ele continuar olhando é bem maior. Se não está, o trabalho pode passar batido, mesmo sendo bom.
