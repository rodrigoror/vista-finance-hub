
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Globe, 
  Shield, 
  Users,
  BarChart3,
  Calculator,
  FileText,
  Briefcase,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: TrendingUp,
      title: 'Gestão de Investimentos',
      description: 'Estratégias personalizadas de investimento com foco em maximização de retornos e diversificação internacional.',
      features: [
        'Análise completa de portfólio',
        'Diversificação internacional',
        'Monitoramento 24/7',
        'Relatórios detalhados',
        'Rebalanceamento automático'
      ],
      price: 'A partir de R$ 5.000/mês'
    },
    {
      icon: Globe,
      title: 'Consultoria Internacional',
      description: 'Expertise em mercados globais para expansão empresarial e otimização de operações internacionais.',
      features: [
        'Análise de mercados internacionais',
        'Estratégias de entrada',
        'Compliance internacional',
        'Estruturação financeira',
        'Suporte regulatório'
      ],
      price: 'A partir de R$ 8.000/mês'
    },
    {
      icon: Shield,
      title: 'Gestão de Riscos',
      description: 'Identificação, avaliação e mitigação de riscos financeiros em operações domésticas e internacionais.',
      features: [
        'Avaliação de riscos financeiros',
        'Modelagem de cenários',
        'Planos de contingência',
        'Hedge de moedas',
        'Monitoramento contínuo'
      ],
      price: 'A partir de R$ 6.000/mês'
    },
    {
      icon: BarChart3,
      title: 'Análise Financeira',
      description: 'Análises profundas e insights estratégicos para tomada de decisões financeiras assertivas.',
      features: [
        'Análise de demonstrativos',
        'Projeções financeiras',
        'Valuation de empresas',
        'Due diligence',
        'Benchmarking setorial'
      ],
      price: 'A partir de R$ 4.000/mês'
    },
    {
      icon: Calculator,
      title: 'Planejamento Fiscal',
      description: 'Otimização da carga tributária através de estratégias fiscais eficientes e compliance.',
      features: [
        'Planejamento tributário',
        'Estruturação fiscal',
        'Transfer pricing',
        'Compliance fiscal',
        'Elisão fiscal'
      ],
      price: 'A partir de R$ 7.000/mês'
    },
    {
      icon: Briefcase,
      title: 'Advisory Estratégico',
      description: 'Consultoria estratégica para fusões, aquisições e reestruturações empresariais.',
      features: [
        'M&A advisory',
        'Reestruturação empresarial',
        'Captação de recursos',
        'IPO advisory',
        'Private equity'
      ],
      price: 'Sob consulta'
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Análise Inicial',
      description: 'Avaliação completa da situação atual da empresa e identificação de oportunidades.'
    },
    {
      step: '02',
      title: 'Estratégia Personalizada',
      description: 'Desenvolvimento de estratégia customizada baseada nos objetivos específicos.'
    },
    {
      step: '03',
      title: 'Implementação',
      description: 'Execução da estratégia com acompanhamento detalhado e ajustes necessários.'
    },
    {
      step: '04',
      title: 'Monitoramento',
      description: 'Acompanhamento contínuo dos resultados e otimização das estratégias.'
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
              Nossos <span className="gradient-text">Serviços</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Soluções financeiras completas e personalizadas para empresas que buscam 
              crescimento sustentável e expansão internacional.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <Card key={index} className="hover-lift h-full flex flex-col">
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-finance-blue rounded-full mb-4">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                  <p className="text-gray-600">{service.description}</p>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between">
                  <div>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="border-t pt-4">
                      <Badge variant="secondary" className="mb-4">
                        {service.price}
                      </Badge>
                      <Button className="w-full bg-finance-blue hover:bg-finance-darkblue">
                        Solicitar Proposta
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Como Trabalhamos</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nossa metodologia comprovada garante resultados excepcionais através 
              de um processo estruturado e personalizado.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <Card key={index} className="text-center hover-lift">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-finance-blue rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Por que escolher a <span className="gradient-text">FinanceGlobal</span>?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Expertise Internacional</h3>
                    <p className="text-gray-600">Mais de 15 anos de experiência em mercados globais</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Equipe Qualificada</h3>
                    <p className="text-gray-600">Profissionais certificados e especializados</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Soluções Personalizadas</h3>
                    <p className="text-gray-600">Estratégias adaptadas às necessidades específicas</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Resultados Comprovados</h3>
                    <p className="text-gray-600">Histórico de sucesso com mais de 500 empresas</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-r from-finance-blue to-finance-gold rounded-2xl shadow-2xl flex items-center justify-center">
                <Users className="h-32 w-32 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-finance-gold rounded-full flex items-center justify-center shadow-lg">
                <FileText className="h-12 w-12 text-white" />
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
                <Shield className="h-10 w-10 text-finance-blue" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-finance-blue to-finance-darkblue">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Pronto para transformar sua empresa?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e descubra como nossos serviços podem 
            acelerar o crescimento da sua empresa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-finance-blue hover:bg-gray-100 px-8 py-4 text-lg">
                Solicitar Consulta Gratuita
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-finance-blue px-8 py-4 text-lg">
              Baixar Portfólio
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
