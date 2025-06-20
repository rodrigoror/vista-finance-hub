
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  MessageSquare,
  Users,
  Building2
} from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'contato@financeglobal.com',
      description: 'Envie sua mensagem e responderemos em até 24h'
    },
    {
      icon: Phone,
      title: 'Telefone',
      value: '+55 (11) 9999-9999',
      description: 'Atendimento de segunda a sexta, 9h às 18h'
    },
    {
      icon: MapPin,
      title: 'Endereço',
      value: 'Av. Paulista, 1000 - São Paulo/SP',
      description: 'Nosso escritório principal no coração financeiro'
    },
    {
      icon: Clock,
      title: 'Horário',
      value: 'Segunda a Sexta: 9h às 18h',
      description: 'Atendimento presencial e remoto disponível'
    }
  ];

  const offices = [
    {
      city: 'São Paulo',
      country: 'Brasil',
      address: 'Av. Paulista, 1000',
      phone: '+55 (11) 9999-9999'
    },
    {
      city: 'Nova York',
      country: 'Estados Unidos',
      address: '350 5th Avenue',
      phone: '+1 (212) 555-0123'
    },
    {
      city: 'Londres',
      country: 'Reino Unido',
      address: '1 King William St',
      phone: '+44 20 7946 0958'
    },
    {
      city: 'Singapura',
      country: 'Singapura',
      address: '1 Raffles Place',
      phone: '+65 6123 4567'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-finance-lightgray via-white to-blue-50">
        <div className="container mx-auto section-padding">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Entre em <span className="gradient-text">Contato</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Estamos prontos para ajudar sua empresa a alcançar novos patamares. 
              Entre em contato conosco e descubra como podemos transformar seus negócios.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center">
                    <MessageSquare className="h-6 w-6 mr-2 text-finance-blue" />
                    Envie sua Mensagem
                  </CardTitle>
                  <p className="text-gray-600">
                    Preencha o formulário abaixo e nossa equipe entrará em contato em até 24 horas.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Nome *</Label>
                      <Input id="firstName" placeholder="Seu nome" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Sobrenome *</Label>
                      <Input id="lastName" placeholder="Seu sobrenome" className="mt-1" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" placeholder="seu@email.com" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="phone">Telefone</Label>
                      <Input id="phone" placeholder="(11) 99999-9999" className="mt-1" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="company">Empresa *</Label>
                    <Input id="company" placeholder="Nome da sua empresa" className="mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="service">Serviço de Interesse</Label>
                    <select className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-finance-blue">
                      <option value="">Selecione um serviço</option>
                      <option value="investment">Gestão de Investimentos</option>
                      <option value="international">Consultoria Internacional</option>
                      <option value="risk">Gestão de Riscos</option>
                      <option value="analysis">Análise Financeira</option>
                      <option value="tax">Planejamento Fiscal</option>
                      <option value="advisory">Advisory Estratégico</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="message">Mensagem *</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Conte-nos sobre suas necessidades e objetivos..."
                      className="mt-1"
                      rows={5}
                    />
                  </div>

                  <Button className="w-full bg-finance-blue hover:bg-finance-darkblue" size="lg">
                    <Send className="h-5 w-5 mr-2" />
                    Enviar Mensagem
                  </Button>

                  <p className="text-sm text-gray-600 text-center">
                    Ao enviar este formulário, você concorda com nossa política de privacidade.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building2 className="h-6 w-6 mr-2 text-finance-blue" />
                    Informações de Contato
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-10 h-10 bg-finance-blue rounded-lg flex items-center justify-center">
                        <info.icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{info.title}</h3>
                        <p className="text-finance-blue font-medium">{info.value}</p>
                        <p className="text-sm text-gray-600">{info.description}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Consulta Gratuita</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Agende uma consulta gratuita de 30 minutos com nossos especialistas.
                  </p>
                  <Button className="w-full bg-finance-gold hover:bg-yellow-600 text-white">
                    <Users className="h-5 w-5 mr-2" />
                    Agendar Consulta
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nossos Escritórios Globais</h2>
            <p className="text-xl text-gray-600">
              Presença internacional para atender você onde estiver
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, index) => (
              <Card key={index} className="hover-lift text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-finance-blue rounded-full mx-auto mb-4 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{office.city}</h3>
                  <p className="text-finance-blue font-medium mb-2">{office.country}</p>
                  <p className="text-sm text-gray-600 mb-1">{office.address}</p>
                  <p className="text-sm text-gray-600">{office.phone}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Perguntas Frequentes</h2>
            <p className="text-xl text-gray-600">
              Respostas para as dúvidas mais comuns
            </p>
          </div>
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Qual é o investimento mínimo para os serviços?</h3>
                <p className="text-gray-600">
                  O investimento varia conforme o serviço e complexidade. Nossos pacotes iniciam 
                  a partir de R$ 4.000 mensais, mas oferecemos soluções customizadas para cada necessidade.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Vocês atendem empresas de todos os portes?</h3>
                <p className="text-gray-600">
                  Sim, atendemos desde startups até grandes corporações. Nossos serviços são 
                  adaptados ao porte e necessidades específicas de cada empresa.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Como funciona o processo de onboarding?</h3>
                <p className="text-gray-600">
                  Após o primeiro contato, fazemos uma análise detalhada da sua empresa, 
                  desenvolvemos uma proposta personalizada e, após aprovação, iniciamos 
                  a implementação com acompanhamento dedicado.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
