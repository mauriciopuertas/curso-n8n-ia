import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Users, BookOpen, Star, Download, MessageCircle, ChevronDown } from 'lucide-react';
import CourseModule from '@/components/CourseModule';
import LessonView from '@/components/LessonView';
import { courseModules, getModuleById, getLessonById } from '@/data/courseData';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);

  const handleModuleSelect = (moduleId) => {
    const module = getModuleById(moduleId);
    setSelectedModule(module);
    setCurrentView('module');
  };

  const handleLessonSelect = (lesson) => {
    setSelectedLesson(lesson);
    setCurrentView('lesson');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedModule(null);
    setSelectedLesson(null);
  };

  const handleBackToModule = () => {
    setCurrentView('module');
    setSelectedLesson(null);
  };

  if (currentView === 'lesson') {
    return <LessonView lesson={selectedLesson} onBack={handleBackToModule} />;
  }

  if (currentView === 'module') {
    return (
      <CourseModule 
        module={selectedModule} 
        onBack={handleBackToHome}
        onLessonSelect={handleLessonSelect}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">n8n</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">n8n para Automação e IA</h1>
                <p className="text-sm text-gray-500">Curso Completo • No-Code • IA</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#modules" className="text-gray-600 hover:text-purple-600 transition-colors">
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  Módulos
                </Badge>
              </a>
              <a href="#projects" className="text-gray-600 hover:text-purple-600 transition-colors">
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  Projetos
                </Badge>
              </a>
              <a href="#materials" className="text-gray-600 hover:text-purple-600 transition-colors">
                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                  Materiais
                </Badge>
              </a>
              <a href="#faq" className="text-gray-600 hover:text-purple-600 transition-colors">
                <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                  FAQ
                </Badge>
              </a>
              <Button className="bg-purple-600 hover:bg-purple-700">
                Começar Agora
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <span className="text-sm font-medium">Curso Completo • No-Code • IA</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Domine o n8n para <span className="text-yellow-300">Automação</span> e <span className="text-yellow-300">IA</span>
              </h1>
              <p className="text-xl mb-8 text-purple-100 leading-relaxed">
                Aprenda a criar automações poderosas e agentes de IA sem programar. Do básico ao avançado, com projetos reais e aplicações práticas para negócios.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-white text-purple-600 hover:bg-gray-100 font-semibold px-8"
                  onClick={() => handleModuleSelect(1)}
                >
                  <BookOpen className="mr-2 h-5 w-5" />
                  Começar o Curso
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-purple-600 font-semibold px-8"
                >
                  Ver Conteúdo
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="ml-auto text-sm text-white/70">Online</span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-white/10 rounded-lg">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs">⚡</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Webhook Trigger</div>
                      <div className="text-xs text-white/70">Receber dados externos</div>
                    </div>
                    <div className="ml-auto w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/10 rounded-lg">
                    <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs">🤖</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium">IA Processing</div>
                      <div className="text-xs text-white/70">Análise inteligente</div>
                    </div>
                    <div className="ml-auto w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/10 rounded-lg">
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs">📱</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Slack Notification</div>
                      <div className="text-xs text-white/70">Enviar resultado</div>
                    </div>
                    <div className="ml-auto w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">○</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Stats */}
        <div className="container mx-auto px-4 mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">6</div>
              <div className="text-purple-200">Módulos</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">20+</div>
              <div className="text-purple-200">Horas de Conteúdo</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-purple-200">Projetos Práticos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section id="modules" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Conteúdo do Curso</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">6 Módulos Progressivos</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Do iniciante ao especialista em automação e IA. Cada módulo constrói sobre o anterior, garantindo uma progressão sólida e prática.
            </p>
          </div>

          <div className="space-y-6">
            {courseModules.map((module, index) => (
              <Card key={module.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-20 bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center p-6">
                      <span className="text-3xl font-bold text-white">{module.id}</span>
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{module.title}</h3>
                          <p className="text-gray-600 mb-4 lg:mb-0">{module.description}</p>
                        </div>
                        <Badge variant="secondary" className="self-start lg:self-center">
                          {module.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {module.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <BookOpen className="h-4 w-4" />
                          {module.lessons?.length || 0} aulas
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          1 projeto
                        </div>
                      </div>
                      <Button 
                        onClick={() => handleModuleSelect(module.id)}
                        className={`${
                          index % 3 === 0 ? 'bg-purple-600 hover:bg-purple-700' :
                          index % 3 === 1 ? 'bg-blue-600 hover:bg-blue-700' :
                          'bg-orange-600 hover:bg-orange-700'
                        } text-white`}
                      >
                        Ver Módulo
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Projetos Práticos</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Projetos Principais do Curso</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Consolide todo o aprendizado com projetos completos que simulam cenários reais de negócios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <Card className="overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="destructive">Avançado</Badge>
                  <span className="text-sm text-gray-500">4-6 horas</span>
                </div>
                <CardTitle className="text-lg">Sistema de Atendimento ao Cliente Automatizado</CardTitle>
                <CardDescription>
                  Integração completa WhatsApp + CRM + IA para triagem e respostas automáticas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Tecnologias:</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">WhatsApp API</Badge>
                    <Badge variant="outline">CRM</Badge>
                    <Badge variant="outline">GPT-4</Badge>
                    <Badge variant="outline">n8n</Badge>
                  </div>
                </div>
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  Ver Projeto Completo
                </Button>
              </CardContent>
            </Card>

            {/* Project 2 */}
            <Card className="overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge className="bg-blue-100 text-blue-800">Intermediário</Badge>
                  <span className="text-sm text-gray-500">3-4 horas</span>
                </div>
                <CardTitle className="text-lg">Automação de Marketing e Vendas com IA</CardTitle>
                <CardDescription>
                  Funil completo com personalização por IA, desde captação até pós-venda
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Tecnologias:</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Email Marketing</Badge>
                    <Badge variant="outline">Segmentação</Badge>
                    <Badge variant="outline">IA</Badge>
                    <Badge variant="outline">Analytics</Badge>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Ver Projeto Completo
                </Button>
              </CardContent>
            </Card>

            {/* Project 3 */}
            <Card className="overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="destructive">Avançado</Badge>
                  <span className="text-sm text-gray-500">5-7 horas</span>
                </div>
                <CardTitle className="text-lg">Gerador de Relatórios Dinâmicos com Insights</CardTitle>
                <CardDescription>
                  Coleta de dados multi-fonte e análise automatizada com IA
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Tecnologias:</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">APIs</Badge>
                    <Badge variant="outline">Banco de Dados</Badge>
                    <Badge variant="outline">IA Analytics</Badge>
                    <Badge variant="outline">Dashboard</Badge>
                  </div>
                </div>
                <Button className="w-full bg-orange-600 hover:bg-orange-700">
                  Ver Projeto Completo
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section id="materials" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Materiais de Apoio</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Recursos Complementares</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Materiais práticos para acelerar seu aprendizado e aplicação dos conhecimentos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Templates de Fluxos n8n</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Arquivos .json importáveis para todos os projetos e casos de uso
                </p>
                <Badge variant="outline" className="text-purple-600 border-purple-200">
                  25+ templates
                </Badge>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Glossário Técnico Completo</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Definições claras de todos os termos de automação, n8n e IA
                </p>
                <Badge variant="outline" className="text-purple-600 border-purple-200">
                  200+ termos
                </Badge>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Checklists de Integração</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Guias passo-a-passo para configurar integrações populares
                </p>
                <Badge variant="outline" className="text-purple-600 border-purple-200">
                  15+ plataformas
                </Badge>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Mapas Mentais</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Diagramas visuais de arquiteturas e conceitos complexos
                </p>
                <Badge variant="outline" className="text-purple-600 border-purple-200">
                  10+ diagramas
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Dúvidas Frequentes</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Perguntas e Respostas</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Esclarecemos as principais dúvidas sobre o curso.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Preciso ter conhecimento de programação?
                  <ChevronDown className="h-5 w-5" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Não! O curso foi desenvolvido especificamente para não-programadores. Você aprenderá tudo do zero, usando a interface visual do n8n.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Quanto tempo leva para completar o curso?
                  <ChevronDown className="h-5 w-5" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  O curso tem mais de 20 horas de conteúdo. Recomendamos dedicar 2-3 horas por semana, completando em 2-3 meses para melhor absorção.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Preciso pagar por ferramentas adicionais?
                  <ChevronDown className="h-5 w-5" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  O n8n tem versão gratuita robusta. Para alguns projetos avançados, você pode precisar de contas gratuitas em serviços como Google, Slack, etc.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Como funciona o suporte durante o curso?
                  <ChevronDown className="h-5 w-5" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Você terá acesso a uma comunidade exclusiva no Discord, além de sessões de Q&A mensais ao vivo.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  O curso é atualizado regularmente?
                  <ChevronDown className="h-5 w-5" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Sim! O n8n evolui constantemente, e mantemos o conteúdo sempre atualizado com as últimas funcionalidades.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">n8n</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">n8n para Automação e IA</h3>
                  <p className="text-gray-400 text-sm">Curso Completo</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Domine o n8n e construa automações poderosas com IA. Do básico ao avançado, com projetos reais e aplicações práticas.
              </p>
              <div className="flex gap-4">
                <Badge className="bg-green-600">👥 1000+ Alunos</Badge>
                <Badge className="bg-yellow-600">⭐ 4.9/5 Avaliação</Badge>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Curso</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#modules" className="hover:text-white transition-colors">Módulos</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">Projetos</a></li>
                <li><a href="#materials" className="hover:text-white transition-colors">Materiais</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Comunidade Discord</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sessões Q&A</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Roadmap</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2025 n8n para Automação e IA. Desenvolvido com ❤️ por Manus AI.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

