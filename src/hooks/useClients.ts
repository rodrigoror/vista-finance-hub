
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

      setClients(data || []);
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
        .insert([clientData])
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

      setClients(prev => [data, ...prev]);
      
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
      const { data, error } = await supabase
        .from('clients')
        .update(clientData)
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

      setClients(prev => prev.map(client => 
        client.id === clientId ? data : client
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
