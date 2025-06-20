
export interface Client {
  id: string;
  name: string;
  billing: number;
  portfolioPosition: number;
  products: {
    etf: number;
    reits: number;
    stocks: number;
  };
  email: string;
  phone: string;
  createdAt: string;
}

export interface CreateClientData {
  name: string;
  billing: number;
  portfolioPosition: number;
  products: {
    etf: number;
    reits: number;
    stocks: number;
  };
  email: string;
  phone: string;
}
