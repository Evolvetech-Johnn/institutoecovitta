-- Execute este script no SQL Editor do seu projeto Supabase

CREATE TABLE registrations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type VARCHAR(10) NOT NULL CHECK (type IN ('pf', 'pj', 'ong')),
  name VARCHAR(255) NOT NULL,
  document VARCHAR(50),
  phone VARCHAR(50) NOT NULL,
  email VARCHAR(255) NOT NULL,
  address TEXT,
  interest VARCHAR(100),
  contact_person VARCHAR(255),
  activity_area TEXT,
  consent_accepted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar RLS (opcional, dependendo de como você quer estruturar, mas seguro)
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- O Backend acessa com service_role (ignorando RLS) ou anon. 
-- Como vamos usar anon, criamos uma policy para permitir inserção:
CREATE POLICY "Permitir inserções anônimas em registrations" 
ON registrations FOR INSERT 
TO anon 
WITH CHECK (true);

