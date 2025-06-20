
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
import { useLanguage } from '@/contexts/LanguageContext';

interface CreateClientModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateClientData) => void;
}

export const CreateClientModal = ({ open, onOpenChange, onSubmit }: CreateClientModalProps) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<CreateClientData>({
    name: '',
    billing: 0,
    portfolioPosition: 0,
    products: {
      etf: 0,
      reits: 0,
      stocks: 0,
    },
    email: '',
    phone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      name: '',
      billing: 0,
      portfolioPosition: 0,
      products: {
        etf: 0,
        reits: 0,
        stocks: 0,
      },
      email: '',
      phone: '',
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
      <DialogContent className="max-w-md material-card">
        <DialogHeader>
          <DialogTitle className="text-material-on-surface">{t('createClient.title')}</DialogTitle>
          <DialogDescription className="text-material-on-surface-variant">
            {t('createClient.subtitle')}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-material-on-surface">{t('createClient.name')}</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder={t('createClient.namePlaceholder')}
              required
              className="border-material-outline focus:border-material-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-material-on-surface">{t('createClient.email')}</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder={t('createClient.emailPlaceholder')}
              required
              className="border-material-outline focus:border-material-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-material-on-surface">{t('createClient.phone')}</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder={t('createClient.phonePlaceholder')}
              required
              className="border-material-outline focus:border-material-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="billing" className="text-material-on-surface">{t('createClient.billing')}</Label>
              <Input
                id="billing"
                type="number"
                value={formData.billing}
                onChange={(e) => handleInputChange('billing', e.target.value)}
                placeholder="0.00"
                min="0"
                step="0.01"
                required
                className="border-material-outline focus:border-material-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="portfolioPosition" className="text-material-on-surface">{t('createClient.portfolioPosition')}</Label>
              <Input
                id="portfolioPosition"
                type="number"
                value={formData.portfolioPosition}
                onChange={(e) => handleInputChange('portfolioPosition', e.target.value)}
                placeholder="0.00"
                min="0"
                step="0.01"
                required
                className="border-material-outline focus:border-material-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-material-on-surface">{t('createClient.productsPurchased')}</Label>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <Label htmlFor="etf" className="text-sm text-material-on-surface-variant">ETF</Label>
                <Input
                  id="etf"
                  type="number"
                  value={formData.products.etf}
                  onChange={(e) => handleInputChange('products.etf', e.target.value)}
                  placeholder="0"
                  min="0"
                  className="border-material-outline focus:border-material-primary"
                />
              </div>
              <div>
                <Label htmlFor="reits" className="text-sm text-material-on-surface-variant">REITs</Label>
                <Input
                  id="reits"
                  type="number"
                  value={formData.products.reits}
                  onChange={(e) => handleInputChange('products.reits', e.target.value)}
                  placeholder="0"
                  min="0"
                  className="border-material-outline focus:border-material-primary"
                />
              </div>
              <div>
                <Label htmlFor="stocks" className="text-sm text-material-on-surface-variant">Stocks</Label>
                <Input
                  id="stocks"
                  type="number"
                  value={formData.products.stocks}
                  onChange={(e) => handleInputChange('products.stocks', e.target.value)}
                  placeholder="0"
                  min="0"
                  className="border-material-outline focus:border-material-primary"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2 mt-6">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="material-button-outlined">
              {t('createClient.cancel')}
            </Button>
            <Button type="submit" className="material-button">
              {t('createClient.create')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
