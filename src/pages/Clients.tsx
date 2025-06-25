
import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Users, Loader2 } from 'lucide-react';
import { Client } from '@/types/client';
import { CreateClientModal } from '@/components/clients/CreateClientModal';
import { EditClientModal } from '@/components/clients/EditClientModal';
import { useClients } from '@/hooks/useClients';

const Clients = () => {
  const { clients, loading, createClient, updateClient, deleteClient } = useClients();
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<Client | null>(null);

  const handleCreateClient = async (clientData: any) => {
    const success = await createClient(clientData);
    if (success) {
      setShowCreateModal(false);
    }
  };

  const handleEditClient = async (clientData: any) => {
    if (selectedClient) {
      const success = await updateClient(selectedClient.id, clientData);
      if (success) {
        setShowEditModal(false);
        setSelectedClient(null);
      }
    }
  };

  const handleDeleteClient = async () => {
    if (clientToDelete) {
      const success = await deleteClient(clientToDelete.id);
      if (success) {
        setShowDeleteDialog(false);
        setClientToDelete(null);
      }
    }
  };

  const openEditModal = (client: Client) => {
    setSelectedClient(client);
    setShowEditModal(true);
  };

  const openDeleteDialog = (client: Client) => {
    setClientToDelete(client);
    setShowDeleteDialog(true);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const getTotalProducts = (products: Client['products']) => {
    return products.etf + products.reits + products.stocks;
  };

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 flex items-center justify-center">
          <div className="flex items-center space-x-2">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>Carregando clientes...</span>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Clientes</h1>
              <p className="text-gray-600">Gerencie sua carteira de clientes</p>
            </div>
            <Button 
              onClick={() => setShowCreateModal(true)}
              className="bg-finance-blue hover:bg-finance-darkblue"
            >
              <Plus className="h-4 w-4 mr-2" />
              Novo Cliente
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Users className="h-8 w-8 text-finance-blue" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total de Clientes</p>
                    <p className="text-2xl font-bold text-gray-900">{clients.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Faturamento Total</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {formatCurrency(clients.reduce((sum, client) => sum + client.billing, 0))}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Patrimônio Total</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {formatCurrency(clients.reduce((sum, client) => sum + client.portfolioPosition, 0))}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Clients Table */}
          <Card>
            <CardHeader>
              <CardTitle>Lista de Clientes</CardTitle>
            </CardHeader>
            <CardContent>
              {clients.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Nenhum cliente encontrado</p>
                  <p className="text-sm text-gray-400">Clique em "Novo Cliente" para adicionar o primeiro cliente</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Faturamento</TableHead>
                      <TableHead>Posição da Carteira</TableHead>
                      <TableHead>Produtos</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {clients.map((client) => (
                      <TableRow key={client.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{client.name}</div>
                            <div className="text-sm text-gray-500">{client.email}</div>
                            <div className="text-sm text-gray-500">{client.phone}</div>
                          </div>
                        </TableCell>
                        <TableCell>{formatCurrency(client.billing)}</TableCell>
                        <TableCell>{formatCurrency(client.portfolioPosition)}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex gap-2">
                              <Badge variant="secondary">ETF: {client.products.etf}</Badge>
                              <Badge variant="secondary">REITs: {client.products.reits}</Badge>
                              <Badge variant="secondary">Stocks: {client.products.stocks}</Badge>
                            </div>
                            <div className="text-sm text-gray-500">
                              Total: {getTotalProducts(client.products)} produtos
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => openEditModal(client)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => openDeleteDialog(client)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          {/* Create Client Modal */}
          <CreateClientModal
            open={showCreateModal}
            onOpenChange={setShowCreateModal}
            onSubmit={handleCreateClient}
          />

          {/* Edit Client Modal */}
          {selectedClient && (
            <EditClientModal
              open={showEditModal}
              onOpenChange={setShowEditModal}
              onSubmit={handleEditClient}
              client={selectedClient}
            />
          )}

          {/* Delete Confirmation Dialog */}
          <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirmar Exclusão</DialogTitle>
                <DialogDescription>
                  Tem certeza que deseja excluir o cliente "{clientToDelete?.name}"? 
                  Esta ação não pode ser desfeita.
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-end space-x-2 mt-6">
                <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                  Cancelar
                </Button>
                <Button variant="destructive" onClick={handleDeleteClient}>
                  Excluir
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </main>
    </div>
  );
};

export default Clients;
