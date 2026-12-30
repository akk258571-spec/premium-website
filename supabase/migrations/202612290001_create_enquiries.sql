create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  contact text not null check (char_length(contact) between 4 and 120),
  service text not null check (service in ('web', 'telegram', 'python', 'other')),
  brief text not null check (char_length(brief) between 10 and 3000),
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;

revoke all on table public.enquiries from public, anon, authenticated;
grant insert on table public.enquiries to anon, authenticated;

drop policy if exists "Allow enquiry submissions" on public.enquiries;
create policy "Allow enquiry submissions"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) between 2 and 80
    and char_length(trim(contact)) between 4 and 120
    and service in ('web', 'telegram', 'python', 'other')
    and char_length(trim(brief)) between 10 and 3000
  );
