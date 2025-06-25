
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
    portfolioPosition: 0,
    products: {
      etf: 0,
      reits: 0,
      stocks: 0,
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      name: '',
      email: '',
      phone: '',
      billing: 0,
      portfolioPosition: 0,
      products: {
        etf: 0,
        reits: 0,
        stocks: 0,
      },
    });
  };

  const handleInputChange = (field: string, value: string | number) => {
    if (field.startsWith('products.')) {
      const productField = field.split('.')[1];
      setFormData(prev => ({
        ...prev,
        products: {
          ...prev.products,
          [productField]: Number(value)
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: typeof value === 'string' ? value : Number(value)
      }));
    }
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
              <Label htmlFor="portfolioPosition">Posição da Carteira (R$)</Label>
              <Input
                id="portfolioPosition"
                type="number"
                value={formData.portfolioPosition}
                onChange={(e) => handleInputChange('portfolioPosition', e.target.value)}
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
                <Label htmlFor="etf" className="text-sm">ETF</Label>
                <Input
                  id="etf"
                  type="number"
                  value={formData.products.etf}
                  onChange={(e) => handleInputChange('products.etf', e.target.value)}
                  placeholder="0"
                  min="0"
                />
              </div>
              <div>
                <Label htmlFor="reits" className="text-sm">REITs</Label>
                <Input
                  id="reits"
                  type="number"
                  value={formData.products.reits}
                  onChange={(e) => handleInputChange('products.reits', e.target.value)}
                  placeholder="0"
                  min="0"
                />
              </div>
              <div>
                <Label htmlFor="stocks" className="text-sm">Stocks</Label>
                <Input
                  id="stocks"
                  type="number"
                  value={formData.products.stocks}
                  onChange={(e) => handleInputChange('products.stocks', e.target.value)}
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
