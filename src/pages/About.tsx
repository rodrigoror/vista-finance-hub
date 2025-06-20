
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Users, 
  Globe, 
  Award, 
  TrendingUp,
  Target,
  Shield,
  Lightbulb,
  Heart
} from 'lucide-react';

const About = () => {
  const team = [
    {
      name: 'Carlos Eduardo Silva',
      position: 'CEO & Fundador',
      experience: '20+ anos',
      specialization: 'Mercados Globais'
    },
    {
      name: 'Maria Fernanda Costa',
      position: 'CFO',
      experience: '15+ anos',
      specialization: 'Gestão Financeira'
    },
    {
      name: 'João Roberto Santos',
      position: 'CTO',
      experience: '18+ anos',
      specialization: 'Tecnologia Financeira'
    },
    {
      name: 'Ana Paula Lima',
      position: 'Diretora de Operações',
      experience: '12+ anos',
      specialization: 'Operações Internacionais'
    }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Confiança',
      description: 'Transparência e ética em todas as nossas operações e relacionamentos com clientes.'
    },
    {
      icon: Target,
      title: 'Excelência',
      description: 'Busca constante pela perfeição em cada serviço prestado e solução oferecida.'
    },
    {
      icon: Lightbulb,
      title: 'Inovação',
      description: 'Sempre na vanguarda das tecnologias e metodologias financeiras mais avançadas.'
    },
    {
      icon: Heart,
      title: 'Compromisso',
      description: 'Dedicação total ao sucesso e crescimento sustentável de nossos clientes.'
    }
  ];

  const milestones = [
    { year: '2009', event: 'Fundação da FinanceGlobal' },
    { year: '2012', event: 'Primeiro escritório internacional' },
    { year: '2015', event: 'R$ 1 bilhão em patrimônio gerenciado' },
    { year: '2018', event: 'Expansão para 25 países' },
    { year: '2021', event: '500+ empresas atendidas' },
    { year: '2024', event: 'R$ 2 bilhões em patrimônio gerenciado' }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-finance-lightgray via-white to-blue-50">
        <div className="container mx-auto section-padding">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Sobre a <span className="gradient-text">FinanceGlobal</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Há mais de 15 anos, somos pioneiros em soluções financeiras internacionais, 
              ajudando empresas a expandir seus horizontes e alcançar o sucesso global.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <Card className="text-center hover-lift">
              <CardContent className="p-8">
                <Target className="h-12 w-12 text-finance-blue mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Nossa Missão</h3>
                <p className="text-gray-600">
                  Capacitar empresas para o sucesso em mercados globais através de 
                  soluções financeiras inovadoras e assessoria especializada.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover-lift">
              <CardContent className="p-8">
                <Globe className="h-12 w-12 text-finance-blue mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Nossa Visão</h3>
                <p className="text-gray-600">
                  Ser a empresa líder mundial em consultoria financeira internacional, 
                  reconhecida pela excelência e inovação.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover-lift">
              <CardContent className="p-8">
                <Award className="h-12 w-12 text-finance-blue mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Nossos Valores</h3>
                <p className="text-gray-600">
                  Integridade, excelência, inovação e compromisso com o sucesso 
                  de nossos clientes em todas as operações.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Values Grid */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Nossos Princípios</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="hover-lift">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-finance-blue rounded-full mb-4">
                      <value.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-3">{value.title}</h3>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Nossa Jornada</h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-finance-blue"></div>
              {milestones.map((milestone, index) => (
                <div key={index} className="relative flex items-center mb-8">
                  <div className="absolute left-6 w-4 h-4 bg-finance-blue rounded-full border-4 border-white shadow"></div>
                  <div className="ml-16">
                    <Card className="hover-lift">
                      <CardContent className="p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <span className="text-finance-blue font-bold text-lg">{milestone.year}</span>
                            <p className="text-gray-700 mt-1">{milestone.event}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Nossa Equipe Executiva</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Profissionais experientes e qualificados, unidos pela paixão em 
              transformar empresas através de soluções financeiras inovadoras.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="hover-lift text-center">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-finance-blue to-finance-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                  <p className="text-finance-blue font-medium mb-2">{member.position}</p>
                  <p className="text-sm text-gray-600 mb-1">{member.experience}</p>
                  <p className="text-sm text-gray-600">{member.specialization}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-finance-blue">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <TrendingUp className="h-12 w-12 text-white mx-auto mb-4" />
              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">15+</div>
              <div className="text-blue-100">Anos de Experiência</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <Globe className="h-12 w-12 text-white mx-auto mb-4" />
              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">50+</div>
              <div className="text-blue-100">Países de Atuação</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Users className="h-12 w-12 text-white mx-auto mb-4" />
              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">500+</div>
              <div className="text-blue-100">Empresas Atendidas</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <Award className="h-12 w-12 text-white mx-auto mb-4" />
              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">98%</div>
              <div className="text-blue-100">Satisfação dos Clientes</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
