
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Globe, 
  Shield, 
  Users, 
  ArrowRight, 
  CheckCircle,
  BarChart3,
  Target,
  Award
} from 'lucide-react';

const Index = () => {
  const features = [
    {
      icon: TrendingUp,
      title: 'Assessoria Especializada',
      description: 'Consultoria financeira personalizada para empresas que buscam crescimento internacional.'
    },
    {
      icon: Globe,
      title: 'Alcance Global',
      description: 'Expertise em mercados internacionais com presença em múltiplos países.'
    },
    {
      icon: Shield,
      title: 'Segurança Garantida',
      description: 'Proteção total de dados e conformidade com regulamentações internacionais.'
    },
    {
      icon: Users,
      title: 'Equipe Expert',
      description: 'Profissionais qualificados com experiência em mercados globais.'
    }
  ];

  const stats = [
    { number: '500+', label: 'Empresas Atendidas' },
    { number: '50+', label: 'Países de Atuação' },
    { number: '$2B+', label: 'Patrimônio Gerenciado' },
    { number: '15+', label: 'Anos de Experiência' }
  ];

  const testimonials = [
    {
      name: 'Maria Silva',
      company: 'TechCorp Brasil',
      text: 'A FinanceGlobal transformou nossa estratégia financeira internacional. Resultados excepcionais em apenas 6 meses.'
    },
    {
      name: 'João Santos',
      company: 'ExportMax Ltda',
      text: 'Profissionalismo e expertise incomparáveis. Nossa expansão para novos mercados foi um sucesso completo.'
    },
    {
      name: 'Ana Costa',
      company: 'Global Industries',
      text: 'Parceria estratégica que nos permitiu otimizar nossos investimentos e reduzir riscos significativamente.'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-finance-lightgray via-white to-blue-50">
        <div className="container mx-auto section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Gestão Financeira
                <span className="gradient-text block">Internacional</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Transforme sua empresa com soluções financeiras globais. 
                Assessoria especializada para empresas que pensam grande.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-finance-blue hover:bg-finance-darkblue text-white px-8 py-4 text-lg">
                    Fale Conosco
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline" size="lg" className="px-8 py-4 text-lg border-finance-blue text-finance-blue hover:bg-finance-blue hover:text-white">
                    Nossos Serviços
                  </Button>
                </Link>
              </div>
            </div>
            <div className="animate-float">
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-r from-finance-blue to-finance-gold rounded-2xl shadow-2xl flex items-center justify-center">
                  <BarChart3 className="h-32 w-32 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-finance-gold rounded-full flex items-center justify-center shadow-lg">
                  <Award className="h-12 w-12 text-white" />
                </div>
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <Target className="h-10 w-10 text-finance-blue" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-finance-blue">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Por que escolher a <span className="gradient-text">FinanceGlobal</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos soluções financeiras completas e personalizadas para empresas 
              que buscam crescimento sustentável em mercados internacionais.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-finance-blue rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Nossos Serviços</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Soluções completas para suas necessidades financeiras empresariais
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-lift">
              <CardContent className="p-8">
                <TrendingUp className="h-12 w-12 text-finance-blue mb-4" />
                <h3 className="text-xl font-semibold mb-3">Gestão de Investimentos</h3>
                <p className="text-gray-600 mb-4">
                  Estratégias personalizadas de investimento para maximizar retornos e minimizar riscos.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Análise de portfólio
                  </li>
                  <li className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Diversificação internacional
                  </li>
                  <li className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Monitoramento contínuo
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-8">
                <Globe className="h-12 w-12 text-finance-blue mb-4" />
                <h3 className="text-xl font-semibold mb-3">Consultoria Internacional</h3>
                <p className="text-gray-600 mb-4">
                  Expertise em mercados globais para expansão e otimização de negócios.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Análise de mercado
                  </li>
                  <li className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Estratégias de entrada
                  </li>
                  <li className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Compliance internacional
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-8">
                <Shield className="h-12 w-12 text-finance-blue mb-4" />
                <h3 className="text-xl font-semibold mb-3">Gestão de Riscos</h3>
                <p className="text-gray-600 mb-4">
                  Identificação e mitigação de riscos financeiros em operações globais.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Avaliação de riscos
                  </li>
                  <li className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Planos de contingência
                  </li>
                  <li className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Monitoramento ativo
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg" className="bg-finance-blue hover:bg-finance-darkblue">
                Ver Todos os Serviços
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">O que nossos clientes dizem</h2>
            <p className="text-xl text-gray-600">Depoimentos reais de empresas que transformaram seus negócios</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-lift">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="flex text-finance-gold mb-2">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <p className="text-gray-600 italic">"{testimonial.text}"</p>
                  </div>
                  <div className="border-t pt-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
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
            Entre em contato conosco hoje mesmo e descubra como podemos ajudar 
            sua empresa a alcançar novos patamares no mercado internacional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-finance-blue hover:bg-gray-100 px-8 py-4 text-lg">
                Solicitar Consulta Gratuita
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-finance-blue px-8 py-4 text-lg">
                Acessar Portal do Cliente
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
