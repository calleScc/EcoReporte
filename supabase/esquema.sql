-- EcoReporte Cuenca · Semana 10 · Tabla en la nube (Supabase)

create table if not exists public.reportes_publicos (
  id         bigint generated always as identity primary key,
  titulo     text not null check (char_length(titulo) between 5 and 80),
  categoria  text not null check (categoria in ('basura', 'areas_verdes', 'agua', 'otro')),
  barrio     text not null check (char_length(barrio) between 1 and 60),
  latitud    double precision not null check (latitud between -90 and 90),
  longitud   double precision not null check (longitud between -180 and 180),
  resuelto   boolean not null default false,
  creado_en  timestamptz not null default now()
);

grant select, insert on public.reportes_publicos to anon;

alter table public.reportes_publicos enable row level security;

create policy "Todos pueden ver los reportes"
  on public.reportes_publicos for select
  to anon
  using (true);

create policy "Todos pueden publicar reportes nuevos"
  on public.reportes_publicos for insert
  to anon
  with check (resuelto = false);