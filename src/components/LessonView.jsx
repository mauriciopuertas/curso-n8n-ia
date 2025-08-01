import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Play, FileText, Code, CheckCircle } from 'lucide-react';

const LessonView = ({ lesson, onBack }) => {
  const [completed, setCompleted] = useState(false);

  if (!lesson) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-6 flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao Módulo
        </Button>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Conteúdo Principal */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <Badge variant="secondary" className="mb-2">
                  {lesson.type}
                </Badge>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {lesson.title}
                </h1>
                <p className="text-gray-600">
                  Duração: {lesson.duration}
                </p>
              </div>

              {/* Área do Vídeo */}
              <Card className="mb-6">
                <CardContent className="p-0">
                  <div className="aspect-video bg-gray-900 rounded-t-lg flex items-center justify-center">
                    <div className="text-center text-white">
                      <Play className="h-16 w-16 mx-auto mb-4 opacity-70" />
                      <p className="text-lg mb-2">Vídeo da Aula</p>
                      <p className="text-sm opacity-70">
                        {lesson.title}
                      </p>
                      <Button 
                        className="mt-4 bg-purple-600 hover:bg-purple-700"
                        size="lg"
                      >
                        <Play className="h-4 w-4 mr-2" />
                        Reproduzir
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Conteúdo da Aula */}
              <Tabs defaultValue="content" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="content">Conteúdo</TabsTrigger>
                  <TabsTrigger value="script">Roteiro</TabsTrigger>
                  <TabsTrigger value="exercise">Exercício</TabsTrigger>
                </TabsList>
                
                <TabsContent value="content" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Material de Apoio
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="prose max-w-none">
                      <div dangerouslySetInnerHTML={{ __html: lesson.content || lesson.description }} />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="script" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Code className="h-5 w-5" />
                        Roteiro da Aula
                      </CardTitle>
                      <CardDescription>
                        Acompanhe o roteiro detalhado da vídeo-aula
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <pre className="whitespace-pre-wrap text-sm">
                          {lesson.script || "Roteiro detalhado da aula será exibido aqui..."}
                        </pre>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="exercise" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Exercício Prático</CardTitle>
                      <CardDescription>
                        Pratique o que aprendeu nesta aula
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <h4 className="font-semibold text-blue-900 mb-2">
                            Desafio da Aula
                          </h4>
                          <p className="text-blue-800">
                            {lesson.exercise || "Exercício prático será disponibilizado aqui..."}
                          </p>
                        </div>
                        <Button 
                          onClick={() => setCompleted(!completed)}
                          variant={completed ? "default" : "outline"}
                          className={completed ? "bg-green-600 hover:bg-green-700" : ""}
                        >
                          {completed ? (
                            <>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Exercício Concluído
                            </>
                          ) : (
                            "Marcar como Concluído"
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle>Progresso da Aula</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Progresso</span>
                      <span className="text-sm font-semibold">
                        {completed ? "100%" : "0%"}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${
                          completed ? "bg-green-500 w-full" : "bg-purple-500 w-0"
                        }`}
                      />
                    </div>
                    
                    <div className="pt-4 border-t">
                      <h4 className="font-semibold mb-2">Recursos da Aula</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Play className="h-4 w-4 text-purple-500" />
                          Vídeo-aula ({lesson.duration})
                        </li>
                        <li className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-blue-500" />
                          Material de apoio
                        </li>
                        <li className="flex items-center gap-2">
                          <Code className="h-4 w-4 text-green-500" />
                          Exercício prático
                        </li>
                      </ul>
                    </div>

                    <div className="pt-4 border-t">
                      <Button 
                        className="w-full bg-purple-600 hover:bg-purple-700"
                        disabled={!completed}
                      >
                        Próxima Aula
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonView;

