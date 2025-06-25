
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreateClientData } from '@/types/client';

interface CreateClientModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateClientData) => void;
}

export const CreateClientModal = ({ open, onOpenChange, onSubmit }: CreateClientModalProps) => {
  const [formData, setFormData] = useState<CreateClientData>({
    name: '',
    email: '',
    phone: '',
    billing: 0,
    portfolio_position: 0,
    products_etf: 0,
    products_reits: 0,
    products_stocks: 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      name: '',
      email: '',
      phone: '',
      billing: 0,
      portfolio_position: 0,
      products_etf: 0,
      products_reits: 0,
      products_stocks: 0,
    });
  };

  const handleInputChange = (field: keyof CreateClientData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: typeof value === 'string' ? value : Number(value)
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Novo Cliente</DialogTitle>
          <DialogDescription>
            Preencha os dados do novo cliente
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Digite o nome do cliente"
              required
              minLength={2}
              maxLength={100}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="Digite o email do cliente"
              required
              minLength={5}
              maxLength={255}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Telefone</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="Digite o telefone do cliente"
              required
              minLength={10}
              maxLength={20}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="billing">Faturamento (R$)</Label>
              <Input
                id="billing"
                type="number"
                value={formData.billing}
                onChange={(e) => handleInputChange('billing', e.target.value)}
                placeholder="0.00"
                min="0"
                step="0.01"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="portfolio_position">Posição da Carteira (R$)</Label>
              <Input
                id="portfolio_position"
                type="number"
                value={formData.portfolio_position}
                onChange={(e) => handleInputChange('portfolio_position', e.target.value)}
                placeholder="0.00"
                min="0"
                step="0.01"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Produtos Comprados</Label>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <Label htmlFor="products_etf" className="text-sm">ETF</Label>
                <Input
                  id="products_etf"
                  type="number"
                  value={formData.products_etf}
                  onChange={(e) => handleInputChange('products_etf', e.target.value)}
                  placeholder="0"
                  min="0"
                />
              </div>
              <div>
                <Label htmlFor="products_reits" className="text-sm">REITs</Label>
                <Input
                  id="products_reits"
                  type="number"
                  value={formData.products_reits}
                  onChange={(e) => handleInputChange('products_reits', e.target.value)}
                  placeholder="0"
                  min="0"
                />
              </div>
              <div>
                <Label htmlFor="products_stocks" className="text-sm">Stocks</Label>
                <Input
                  id="products_stocks"
                  type="number"
                  value={formData.products_stocks}
                  onChange={(e) => handleInputChange('products_stocks', e.target.value)}
                  placeholder="0"
                  min="0"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2 mt-6">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-finance-blue hover:bg-finance-darkblue">
              Criar Cliente
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
