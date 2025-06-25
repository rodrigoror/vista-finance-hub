
export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  billing: number;
  portfolio_position: number;
  products_etf: number;
  products_reits: number;
  products_stocks: number;
  created_at: string;
  updated_at: string;
}

export interface CreateClientData {
  name: string;
  email: string;
  phone: string;
  billing: number;
  portfolio_position: number;
  products_etf: number;
  products_reits: number;
  products_stocks: number;
}

export interface UpdateClientData {
  name?: string;
  email?: string;
  phone?: string;
  billing?: number;
  portfolio_position?: number;
  products_etf?: number;
  products_reits?: number;
  products_stocks?: number;
}
