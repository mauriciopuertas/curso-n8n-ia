import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Users, BookOpen, ArrowLeft } from 'lucide-react';

const CourseModule = ({ module, onBack, onLessonSelect }) => {
  if (!module) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-6 flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao Curso
        </Button>

        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4">
              Módulo {module.id}
            </Badge>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {module.title}
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              {module.description}
            </p>
            
            <div className="flex flex-wrap gap-4 text-sm text-gray-500">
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
          </div>

          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Objetivos de Aprendizado</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {module.objectives?.map((objective, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">✓</span>
                      {objective}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Aulas do Módulo</CardTitle>
                <CardDescription>
                  Clique em uma aula para começar a estudar
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {module.lessons?.map((lesson, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => onLessonSelect(lesson)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-semibold">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {lesson.title}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {lesson.duration} • {lesson.type}
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Assistir
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {module.project && (
              <Card>
                <CardHeader>
                  <CardTitle>Projeto do Módulo</CardTitle>
                  <CardDescription>
                    Aplique o conhecimento adquirido em um projeto prático
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {module.project.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {module.project.description}
                    </p>
                    <Button className="bg-purple-600 hover:bg-purple-700">
                      Iniciar Projeto
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseModule;

