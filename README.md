# Torrense · Construtora e Incorporadora

Site institucional da **Torrense**, construtora e incorporadora de Torres (RS) fundada em 1990. O site apresenta a empresa, os empreendimentos entregues e os canais de atendimento, com foco no contato pelo WhatsApp.

> **Status:** em desenvolvimento. Alguns dados ainda aparecem no site como **"DADO A CONFIRMAR"** (veja [Pendências](#pendências)).

![Home do site no desktop](docs/home-desktop.jpg)

<p align="center">
  <img src="docs/subida-3d-desktop.jpg" alt="Cena de subida com as torres em linhas douradas" width="49%">
  <img src="docs/empreendimento-desktop.jpg" alt="Página do empreendimento Edifícios Dom Pedro I e II" width="49%">
</p>

## Páginas

| Página | O que tem |
|---|---|
| **Home** | Apresentação, números, história, obras entregues, mosaico de áreas comuns, empreendimentos em destaque e chamada para o WhatsApp |
| **Empreendimentos** | Lista com filtro por status (na planta, em construção, prontos) |
| **Empreendimento** | Galeria de fotos, descrição, diferenciais, ficha técnica e botão de interesse |
| **Quem Somos** | História, valores, linha do tempo e números |
| **Contato** | WhatsApp, telefone, e-mail, horário e local |
| **Admin** | Painel para cadastrar, editar e excluir empreendimentos (veja [Painel administrativo](#painel-administrativo-e-supabase)) |

## Identidade visual

- **Cores:** preto (`#0f1412`) e dourado (`#c5a77a`), com tons de areia e creme nas seções claras. Todo texto passa no contraste AA.
- **Tipografia:** [Marcellus](https://fonts.google.com/specimen/Marcellus) nos títulos e [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) nos textos.
- **Desenho:** grid de 12 colunas com uma "coluna-régua" numerada (01, 02, 03…), fotos com um canto chanfrado em 45° e detalhes tirados da logo, como o losango e os três filetes da chave.
- **Logo em vetor:** [`src/assets/logo/torrense-logo.svg`](src/assets/logo/torrense-logo.svg) é um redesenho da logo original em PNG, com ângulos exatos. Ainda não substituiu o PNG no site.

## Animações

As animações contam a ideia do título, *"do projeto à entrega das chaves"*:

- **Abertura:** os filetes da chave se desenham e o título sobe.
- **Subida pelo prédio:** a cena fica fixa enquanto a pessoa rola. Primeiro, duas torres em linhas douradas (3D) se constroem andar por andar sobre uma planta. Depois, a foto real se abre pelo canto chanfrado e a câmera sobe do térreo até o topo.
- **Fio dourado:** no desktop, um fio contínuo desce pela coluna-régua e acende o numeral de cada seção.
- **Do traço à foto:** no mosaico, cada foto aparece primeiro como um desenho técnico dourado.
- **Troca de página:** a porta se fecha, a chave da logo entra na fechadura e gira, e a porta se abre na página nova.

Quem ativa **"reduzir movimento"** no sistema vê tudo pronto, sem animação. Nesse caso, o arquivo do 3D nem é baixado.

## Tecnologias

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) para as páginas
- [Tailwind CSS v4](https://tailwindcss.com/) (configuração) e CSS próprio em `src/index.css`
- [GSAP](https://gsap.com/) com ScrollTrigger para as animações ligadas à rolagem e à troca de página
- [Three.js](https://threejs.org/) para as torres em 3D, carregado só depois da página
- [Supabase](https://supabase.com/) para os dados e o login do painel (opcional)

## Como rodar

Requisitos: Node.js 20 ou mais novo e [pnpm](https://pnpm.io/). As versões estão em `.mise.toml`.

```bash
pnpm install
pnpm dev          # servidor de desenvolvimento
pnpm build        # gera a versão final em dist/
pnpm preview      # abre a versão final localmente
```

Com npm também funciona: `npm install` e `npm run dev`.

## Estrutura

```
public/fotos/empreendimentos/   fotos das galerias, uma pasta por empreendimento
src/
  assets/fotos/                 fotos otimizadas usadas na Home, em Quem Somos e no Contato
  assets/logo/                  logo redesenhada em SVG
  components/                   peças reaproveitadas (cabeçalho de página, cartão, galeria, animações)
  context/                      dados dos empreendimentos e login do painel
  data/empreendimentos.ts       empreendimentos e textos padrão
  data/contato.ts               número do WhatsApp
  lib/                          Supabase e coordenação das animações
  pages/                        Home, Empreendimentos, detalhe, Quem Somos, Contato e Admin
supabase/setup.sql              tabela, regras de acesso e carga inicial do banco
docs/                           imagens deste README
```

## Empreendimentos e fotos

Os empreendimentos ficam em [`src/data/empreendimentos.ts`](src/data/empreendimentos.ts). Hoje são:

- **Edifícios Dom Pedro I e II**, em Passo de Torres (SC), finalizados em 2020;
- **Edifício Residencial Imperador**, o primeiro grande empreendimento da Torrense, entregue em 2013.

Campos deixados em branco (`""`) aparecem no site como **"DADO A CONFIRMAR"**.

Para acrescentar fotos:

1. Coloque as imagens em `public/fotos/empreendimentos/<id-do-empreendimento>/`, com cerca de 1600px no lado maior e em JPEG.
2. Inclua cada uma na `galeria` do empreendimento, com um texto alternativo (`alt`) que descreva a foto.
3. A primeira foto da galeria é a capa do empreendimento.

Antes de publicar fotos de celular, remova os dados de localização (GPS) que vêm gravados nelas.

## Painel administrativo e Supabase

O painel fica em `/admin`. Ele funciona de dois jeitos:

- **Sem Supabase (modo local):** os cadastros ficam guardados só no navegador de quem editou. Os visitantes não veem as mudanças. Serve só para testes.
- **Com Supabase:** os cadastros ficam num banco de dados e aparecem para todos os visitantes, e o login é feito com uma conta de administrador.

Para configurar o Supabase:

1. Crie um projeto no [Supabase](https://supabase.com/).
2. No **SQL Editor** do projeto, execute o conteúdo de [`supabase/setup.sql`](supabase/setup.sql). Ele cria a tabela, as regras de acesso e o bucket público das imagens, e já insere os dois empreendimentos reais.
3. Em **Authentication**, desative o cadastro público de contas e crie o usuário administrativo.
4. No SQL Editor, dê o papel de administrador à conta criada, trocando o e-mail:

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'admin@seudominio.com';
   ```

5. Copie `.env.example` para `.env.local` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` com os valores de **Settings → API**. Use somente a chave pública (anon). Nunca coloque a chave `service_role` no site.
6. Reinicie o servidor local. Para publicar, configure as mesmas duas variáveis no serviço de hospedagem e gere um novo deploy.

Visitantes podem consultar os empreendimentos, mas só uma conta com papel `admin` cria, edita ou exclui.

Em **Trajetória da Home** (`/admin/trajetoria`), o painel edita a lista "Nossas obras" da Home. Nessa tela dá para escolher quais obras aparecem e em que ordem. Cada obra pode ser ligada a um empreendimento, e aí vira link para a página dele. Também é possível incluir obras que não têm página, como o Bistek. No Supabase, a lista fica na tabela `site_config`, criada pelo mesmo `setup.sql`. Enquanto a lista não for salva pelo painel, o site mostra a lista padrão de [`src/data/trajetoria.ts`](src/data/trajetoria.ts).

Se houver cadastros guardados no navegador usado antes, entre no painel por esse mesmo navegador e use **Importar dados deste navegador**. Isso copia para o banco os itens que ainda não existem.

## Acessibilidade

- Link "Pular para o conteúdo" e foco visível em todos os elementos clicáveis.
- Contraste AA em todo texto, conferido por cálculo.
- Textos alternativos descritivos nas fotos.
- Links do WhatsApp avisam que abrem em nova aba.
- Respeito à preferência de "reduzir movimento".

## Pendências

- Número real do WhatsApp e do telefone. O número atual é provisório: está em [`src/data/contato.ts`](src/data/contato.ts) e no campo `whatsapp` de cada empreendimento.
- Números "20+ empreendimentos" e "2.500 famílias atendidas", marcados no site como "Dado a confirmar".
- Ficha técnica dos dois empreendimentos (área, dormitórios, vagas, andares e unidades) e a cidade do Edifício Residencial Imperador.
- Fotos do Supermercado Bistek, do Virgínia Business e da Academia Kirra.
- Hospedagem definitiva (por exemplo, Netlify ou Vercel) e configuração do Supabase.
