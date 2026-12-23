create table if not exists public.empreendimentos (
  id text primary key,
  nome text not null,
  status text not null check (status in ('na-planta', 'em-construcao', 'pronto')),
  cidade text not null,
  bairro text not null default '',
  metragem text not null default '',
  dormitorios text not null default '',
  vagas text not null default '',
  andares text not null default '',
  unidades text not null default '',
  descricao text not null default '',
  diferenciais text[] not null default '{}',
  galeria jsonb not null default '[]',
  whatsapp text not null default '',
  whatsapp_msg text not null default '',
  destaque boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.empreendimentos enable row level security;
grant select on public.empreendimentos to anon, authenticated;
grant insert, update, delete on public.empreendimentos to authenticated;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "Anyone can read empreendimentos" on public.empreendimentos;
create policy "Anyone can read empreendimentos"
  on public.empreendimentos for select
  using (true);

drop policy if exists "Authenticated admins can insert empreendimentos" on public.empreendimentos;
create policy "Authenticated admins can insert empreendimentos"
  on public.empreendimentos for insert to authenticated
  with check (public.is_admin());

drop policy if exists "Authenticated admins can update empreendimentos" on public.empreendimentos;
create policy "Authenticated admins can update empreendimentos"
  on public.empreendimentos for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Authenticated admins can delete empreendimentos" on public.empreendimentos;
create policy "Authenticated admins can delete empreendimentos"
  on public.empreendimentos for delete to authenticated
  using (public.is_admin());

-- Empreendimentos reais da Torrense (mesmos dados de src/data/empreendimentos.ts).
-- Campos vazios aparecem no site como "DADO A CONFIRMAR". As fotos ficam em public/fotos/empreendimentos.
insert into public.empreendimentos
  (id, nome, status, cidade, bairro, metragem, dormitorios, vagas, andares, unidades, descricao, diferenciais, galeria, whatsapp, whatsapp_msg, destaque)
values
  (
    'dom-pedro-i-e-ii',
    'Edifícios Dom Pedro I e II',
    'pronto',
    'Passo de Torres, SC',
    '',
    '',
    '',
    '',
    '',
    '',
    'Os Edifícios Dom Pedro I e II, em Passo de Torres (SC), foram finalizados pela Torrense em 2020. São duas torres residenciais com lojas no térreo e área de lazer com piscinas adulto e infantil, deck com pergolado, academia e espaço infantil.',
    array['Piscina adulto e infantil', 'Deck com pergolado', 'Academia', 'Espaço infantil', 'Hall de entrada mobiliado', 'Lojas no térreo'],
    '[{"src":"/fotos/empreendimentos/dom-pedro-i-e-ii/01-fachada.jpg","alt":"Fachada das duas torres, com lojas no térreo"},{"src":"/fotos/empreendimentos/dom-pedro-i-e-ii/02-torres.jpg","alt":"As duas torres vistas do gramado em frente"},{"src":"/fotos/empreendimentos/dom-pedro-i-e-ii/03-hall.jpg","alt":"Hall de entrada com espelhos, poltronas e plantas"},{"src":"/fotos/empreendimentos/dom-pedro-i-e-ii/04-piscinas.jpg","alt":"Deck com piscina adulto e infantil entre as torres"},{"src":"/fotos/empreendimentos/dom-pedro-i-e-ii/05-deck-pergolado.jpg","alt":"Deck com pergolado de madeira entre as torres"},{"src":"/fotos/empreendimentos/dom-pedro-i-e-ii/06-deck-vista.jpg","alt":"Pergolado no deck, com vista aberta ao fundo"},{"src":"/fotos/empreendimentos/dom-pedro-i-e-ii/07-academia.jpg","alt":"Academia com bicicletas ergométricas e estação de musculação"},{"src":"/fotos/empreendimentos/dom-pedro-i-e-ii/08-espaco-infantil.jpg","alt":"Espaço infantil com estantes em forma de casinha e brinquedos"}]'::jsonb,
    '5515999999999',
    'Olá! Gostaria de saber mais sobre os Edifícios Dom Pedro I e II.',
    true
  ),
  (
    'residencial-imperador',
    'Edifício Residencial Imperador',
    'pronto',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    'O Edifício Residencial Imperador foi o primeiro grande empreendimento da Torrense, entregue em 2013. A torre tem lojas no térreo, hall de entrada revestido, espaço infantil e terraço.',
    array['Hall de entrada revestido', 'Espaço infantil', 'Terraço', 'Ambiente com churrasqueira', 'Lojas no térreo'],
    '[{"src":"/fotos/empreendimentos/residencial-imperador/01-fachada.jpg","alt":"Fachada da torre vista de baixo, com lojas no térreo"},{"src":"/fotos/empreendimentos/residencial-imperador/02-fachada-vertical.jpg","alt":"A torre inteira vista da rua"},{"src":"/fotos/empreendimentos/residencial-imperador/03-entrada.jpg","alt":"Porta de entrada com o nome do prédio no capacho"},{"src":"/fotos/empreendimentos/residencial-imperador/04-hall.jpg","alt":"Hall de entrada com paredes revestidas e aparador"},{"src":"/fotos/empreendimentos/residencial-imperador/05-hall-elevador.jpg","alt":"Hall com acesso ao elevador e poltronas"},{"src":"/fotos/empreendimentos/residencial-imperador/06-espaco-infantil.jpg","alt":"Espaço infantil com bancos e brinquedos"},{"src":"/fotos/empreendimentos/residencial-imperador/07-terraco.jpg","alt":"Terraço com escada de madeira e vista para a cidade"},{"src":"/fotos/empreendimentos/residencial-imperador/08-ambiente-churrasqueira.jpg","alt":"Ambiente com churrasqueira e cozinha"}]'::jsonb,
    '5515999999999',
    'Olá! Gostaria de saber mais sobre o Edifício Residencial Imperador.',
    true
  )
on conflict (id) do nothing;

-- Conteúdo editável do site (hoje: a lista "Nossas obras" da Home, chave 'trajetoria').
-- Sem registro, o site usa a lista padrão de src/data/trajetoria.ts.
create table if not exists public.site_config (
  chave text primary key,
  valor jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_config enable row level security;
grant select on public.site_config to anon, authenticated;
grant insert, update, delete on public.site_config to authenticated;

drop policy if exists "Anyone can read site_config" on public.site_config;
create policy "Anyone can read site_config"
  on public.site_config for select
  using (true);

drop policy if exists "Authenticated admins can insert site_config" on public.site_config;
create policy "Authenticated admins can insert site_config"
  on public.site_config for insert to authenticated
  with check (public.is_admin());

drop policy if exists "Authenticated admins can update site_config" on public.site_config;
create policy "Authenticated admins can update site_config"
  on public.site_config for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Authenticated admins can delete site_config" on public.site_config;
create policy "Authenticated admins can delete site_config"
  on public.site_config for delete to authenticated
  using (public.is_admin());

insert into storage.buckets (id, name, public)
values ('empreendimentos', 'empreendimentos', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "Anyone can view empreendimento images" on storage.objects;
create policy "Anyone can view empreendimento images"
  on storage.objects for select
  using (bucket_id = 'empreendimentos');

drop policy if exists "Authenticated admins can upload empreendimento images" on storage.objects;
create policy "Authenticated admins can upload empreendimento images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'empreendimentos' and public.is_admin());

drop policy if exists "Authenticated admins can delete empreendimento images" on storage.objects;
create policy "Authenticated admins can delete empreendimento images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'empreendimentos' and public.is_admin());
