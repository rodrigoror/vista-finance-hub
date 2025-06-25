
-- Criar tabela de clientes
CREATE TABLE public.clients (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(name) >= 2 AND char_length(name) <= 100),
  email TEXT NOT NULL CHECK (char_length(email) >= 5 AND char_length(email) <= 255 AND email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  phone TEXT NOT NULL CHECK (char_length(phone) >= 10 AND char_length(phone) <= 20),
  billing DECIMAL(15,2) NOT NULL DEFAULT 0 CHECK (billing >= 0),
  portfolio_position DECIMAL(15,2) NOT NULL DEFAULT 0 CHECK (portfolio_position >= 0),
  products_etf INTEGER NOT NULL DEFAULT 0 CHECK (products_etf >= 0),
  products_reits INTEGER NOT NULL DEFAULT 0 CHECK (products_reits >= 0),
  products_stocks INTEGER NOT NULL DEFAULT 0 CHECK (products_stocks >= 0),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Adicionar índices para melhor performance
CREATE INDEX idx_clients_email ON public.clients(email);
CREATE INDEX idx_clients_name ON public.clients(name);

-- Habilitar Row Level Security (RLS)
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;

-- Criar políticas RLS (permitindo acesso público por enquanto, mas pode ser restringido depois)
CREATE POLICY "Allow all operations on clients" 
  ON public.clients 
  FOR ALL 
  USING (true) 
  WITH CHECK (true);

-- Inserir alguns dados de exemplo
INSERT INTO public.clients (name, email, phone, billing, portfolio_position, products_etf, products_reits, products_stocks) VALUES
('João Silva', 'joao@email.com', '+55 11 99999-9999', 250000.00, 1250000.00, 15, 8, 32),
('Maria Santos', 'maria@email.com', '+55 11 88888-8888', 180000.00, 890000.00, 12, 5, 28),
('Carlos Oliveira', 'carlos@email.com', '+55 11 77777-7777', 320000.00, 1650000.00, 20, 12, 45);

-- Criar função para atualizar o campo updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Criar trigger para atualizar updated_at automaticamente
CREATE TRIGGER update_clients_updated_at BEFORE UPDATE ON public.clients FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
