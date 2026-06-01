-- HEMOGEN Analytics - Supabase PostgreSQL schema, RLS, auditoria e logs.
create extension if not exists "pgcrypto";

create type public.perfil_usuario as enum ('Administrador', 'Pesquisador', 'Visualizador');
create type public.grupo_abo as enum ('A', 'B', 'AB', 'O');
create type public.fator_rh as enum ('Positivo', 'Negativo');

create table public.usuarios (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null,
  email text not null unique,
  perfil public.perfil_usuario not null default 'Visualizador',
  created_at timestamptz not null default now()
);

create table public.amostras (
  id uuid primary key default gen_random_uuid(),
  data_coleta date not null,
  grupo_abo public.grupo_abo not null,
  fator_rh public.fator_rh not null,
  sexo text not null check (sexo in ('Feminino', 'Masculino', 'Outro', 'Não informado')),
  idade integer not null check (idade between 0 and 120),
  municipio text not null,
  bairro text not null,
  unidade_coleta text not null,
  observacoes text,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id)
);

create table public.fenotipos (
  id uuid primary key default gen_random_uuid(),
  amostra_id uuid not null references public.amostras(id) on delete cascade,
  "D" boolean not null default false,
  "C" boolean not null default false,
  "c" boolean not null default false,
  "E" boolean not null default false,
  "e" boolean not null default false,
  "K" boolean not null default false,
  "k" boolean not null default false,
  "Fya" boolean not null default false,
  "Fyb" boolean not null default false,
  "Jka" boolean not null default false,
  "Jkb" boolean not null default false,
  "S" boolean not null default false,
  "s" boolean not null default false
);

create table public.anticorpos (
  id uuid primary key default gen_random_uuid(),
  amostra_id uuid not null references public.amostras(id) on delete cascade,
  anticorpo text not null,
  titulo text,
  data_identificacao date not null
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  table_name text not null,
  record_id uuid,
  action text not null,
  old_data jsonb,
  new_data jsonb,
  changed_by uuid default auth.uid(),
  changed_at timestamptz not null default now()
);

create table public.access_logs (
  id bigint generated always as identity primary key,
  user_id uuid default auth.uid(),
  route text not null,
  ip inet,
  user_agent text,
  accessed_at timestamptz not null default now()
);

create or replace function public.current_user_profile()
returns public.perfil_usuario
language sql stable security definer
set search_path = public
as $$
  select perfil from public.usuarios where id = auth.uid()
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce(public.current_user_profile() = 'Administrador', false)
$$;

create or replace function public.can_write_research()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce(public.current_user_profile() in ('Administrador', 'Pesquisador'), false)
$$;

create or replace function public.audit_trigger()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.audit_logs(table_name, record_id, action, old_data, new_data)
  values (tg_table_name, coalesce(new.id, old.id), tg_op, to_jsonb(old), to_jsonb(new));
  return coalesce(new, old);
end;
$$;

create trigger audit_amostras after insert or update or delete on public.amostras for each row execute function public.audit_trigger();
create trigger audit_fenotipos after insert or update or delete on public.fenotipos for each row execute function public.audit_trigger();
create trigger audit_anticorpos after insert or update or delete on public.anticorpos for each row execute function public.audit_trigger();

alter table public.usuarios enable row level security;
alter table public.amostras enable row level security;
alter table public.fenotipos enable row level security;
alter table public.anticorpos enable row level security;
alter table public.audit_logs enable row level security;
alter table public.access_logs enable row level security;

create policy "usuarios podem ver o proprio perfil" on public.usuarios for select using (id = auth.uid() or public.is_admin());
create policy "somente admin gerencia usuarios" on public.usuarios for all using (public.is_admin()) with check (public.is_admin());

create policy "usuarios autenticados leem amostras" on public.amostras for select using (auth.role() = 'authenticated');
create policy "pesquisadores inserem amostras" on public.amostras for insert with check (public.can_write_research());
create policy "pesquisadores atualizam amostras" on public.amostras for update using (public.can_write_research()) with check (public.can_write_research());
create policy "somente admin exclui amostras" on public.amostras for delete using (public.is_admin());

create policy "usuarios autenticados leem fenotipos" on public.fenotipos for select using (auth.role() = 'authenticated');
create policy "pesquisadores gerenciam fenotipos" on public.fenotipos for all using (public.can_write_research()) with check (public.can_write_research());

create policy "usuarios autenticados leem anticorpos" on public.anticorpos for select using (auth.role() = 'authenticated');
create policy "pesquisadores gerenciam anticorpos" on public.anticorpos for all using (public.can_write_research()) with check (public.can_write_research());

create policy "somente admin le auditoria" on public.audit_logs for select using (public.is_admin());
create policy "usuarios autenticados registram acesso" on public.access_logs for insert with check (auth.role() = 'authenticated');
create policy "somente admin le acessos" on public.access_logs for select using (public.is_admin());

create index idx_amostras_data_coleta on public.amostras(data_coleta);
create index idx_amostras_municipio_bairro on public.amostras(municipio, bairro);
create index idx_amostras_abo_rh on public.amostras(grupo_abo, fator_rh);
create index idx_anticorpos_nome on public.anticorpos(anticorpo);
