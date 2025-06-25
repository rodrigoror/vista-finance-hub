
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Client, CreateClientData, UpdateClientData } from '@/types/client';
import { useToast } from '@/hooks/use-toast';

export const useClients = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchClients = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching clients:', error);
        toast({
          title: "Erro ao carregar clientes",
          description: "Não foi possível carregar a lista de clientes.",
          variant: "destructive",
        });
        return;
      }

      // Transform the data to match our Client interface
      const transformedClients: Client[] = (data || []).map(client => ({
        id: client.id,
        name: client.name,
        email: client.email,
        phone: client.phone,
        billing: client.billing,
        portfolioPosition: client.portfolio_position,
        products: {
          etf: client.products_etf,
          reits: client.products_reits,
          stocks: client.products_stocks,
        },
        createdAt: client.created_at,
      }));

      setClients(transformedClients);
    } catch (error) {
      console.error('Error in fetchClients:', error);
      toast({
        title: "Erro inesperado",
        description: "Ocorreu um erro inesperado ao carregar os clientes.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const createClient = async (clientData: CreateClientData) => {
    try {
      const { data, error } = await supabase
        .from('clients')
        .insert([{
          name: clientData.name,
          email: clientData.email,
          phone: clientData.phone,
          billing: clientData.billing,
          portfolio_position: clientData.portfolioPosition,
          products_etf: clientData.products.etf,
          products_reits: clientData.products.reits,
          products_stocks: clientData.products.stocks,
        }])
        .select()
        .single();

      if (error) {
        console.error('Error creating client:', error);
        toast({
          title: "Erro ao criar cliente",
          description: "Não foi possível criar o cliente. Verifique os dados e tente novamente.",
          variant: "destructive",
        });
        return false;
      }

      // Transform and add the new client to the state
      const newClient: Client = {
        id: data.id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        billing: data.billing,
        portfolioPosition: data.portfolio_position,
        products: {
          etf: data.products_etf,
          reits: data.products_reits,
          stocks: data.products_stocks,
        },
        createdAt: data.created_at,
      };

      setClients(prev => [newClient, ...prev]);
      
      toast({
        title: "Cliente criado",
        description: "O cliente foi criado com sucesso.",
      });
      
      return true;
    } catch (error) {
      console.error('Error in createClient:', error);
      toast({
        title: "Erro inesperado",
        description: "Ocorreu um erro inesperado ao criar o cliente.",
        variant: "destructive",
      });
      return false;
    }
  };

  const updateClient = async (clientId: string, clientData: UpdateClientData) => {
    try {
      const updateData: any = {};
      
      if (clientData.name !== undefined) updateData.name = clientData.name;
      if (clientData.email !== undefined) updateData.email = clientData.email;
      if (clientData.phone !== undefined) updateData.phone = clientData.phone;
      if (clientData.billing !== undefined) updateData.billing = clientData.billing;
      if (clientData.portfolioPosition !== undefined) updateData.portfolio_position = clientData.portfolioPosition;
      if (clientData.products?.etf !== undefined) updateData.products_etf = clientData.products.etf;
      if (clientData.products?.reits !== undefined) updateData.products_reits = clientData.products.reits;
      if (clientData.products?.stocks !== undefined) updateData.products_stocks = clientData.products.stocks;

      const { data, error } = await supabase
        .from('clients')
        .update(updateData)
        .eq('id', clientId)
        .select()
        .single();

      if (error) {
        console.error('Error updating client:', error);
        toast({
          title: "Erro ao atualizar cliente",
          description: "Não foi possível atualizar o cliente. Verifique os dados e tente novamente.",
          variant: "destructive",
        });
        return false;
      }

      // Update the client in the state
      setClients(prev => prev.map(client => 
        client.id === clientId 
          ? {
              id: data.id,
              name: data.name,
              email: data.email,
              phone: data.phone,
              billing: data.billing,
              portfolioPosition: data.portfolio_position,
              products: {
                etf: data.products_etf,
                reits: data.products_reits,
                stocks: data.products_stocks,
              },
              createdAt: data.created_at,
            }
          : client
      ));

      toast({
        title: "Cliente atualizado",
        description: "As informações do cliente foram atualizadas com sucesso.",
      });
      
      return true;
    } catch (error) {
      console.error('Error in updateClient:', error);
      toast({
        title: "Erro inesperado",
        description: "Ocorreu um erro inesperado ao atualizar o cliente.",
        variant: "destructive",
      });
      return false;
    }
  };

  const deleteClient = async (clientId: string) => {
    try {
      const { error } = await supabase
        .from('clients')
        .delete()
        .eq('id', clientId);

      if (error) {
        console.error('Error deleting client:', error);
        toast({
          title: "Erro ao deletar cliente",
          description: "Não foi possível deletar o cliente. Tente novamente.",
          variant: "destructive",
        });
        return false;
      }

      // Remove the client from the state
      setClients(prev => prev.filter(client => client.id !== clientId));
      
      toast({
        title: "Cliente deletado",
        description: "O cliente foi removido com sucesso.",
        variant: "destructive",
      });
      
      return true;
    } catch (error) {
      console.error('Error in deleteClient:', error);
      toast({
        title: "Erro inesperado",
        description: "Ocorreu um erro inesperado ao deletar o cliente.",
        variant: "destructive",
      });
      return false;
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  return {
    clients,
    loading,
    createClient,
    updateClient,
    deleteClient,
    refetch: fetchClients,
  };
};
