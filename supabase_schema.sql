-- supabase_schema.sql
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  name text,
  created_at timestamptz default now()
);

create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  question text,
  answer jsonb,
  citations jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz
);

create table if not exists usage (
  user_id uuid references users(id) primary key,
  questions_count int default 0,
  reports_count int default 0,
  credits int default 0
);

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  filename text,
  text text,
  embeddings vector(1536), -- optional if using pgvector
  uploaded_at timestamptz default now()
);

create table if not exists history (
  user_id uuid references users(id),
  report_id uuid references reports(id),
  created_at timestamptz default now()
);
