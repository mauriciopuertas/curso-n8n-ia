export const courseModules = [
  {
    id: 1,
    title: "Fundamentos do n8n e Lógica de Automação",
    description: "Aprenda os conceitos básicos, instalação e primeiros fluxos de trabalho",
    duration: "3h 30min",
    status: "Disponível",
    objectives: [
      "Compreender os conceitos fundamentais de automação de processos",
      "Instalar e configurar o n8n em diferentes ambientes",
      "Criar seus primeiros fluxos de trabalho simples",
      "Entender a lógica de nós e conexões",
      "Configurar triggers básicos e ações"
    ],
    lessons: [
      {
        id: "1-1",
        title: "Introdução à Automação de Processos",
        duration: "45 min",
        type: "Vídeo-aula",
        description: "Entenda o que é automação, seus benefícios e como o n8n se posiciona no mercado.",
        content: `
          <h2>O que é Automação de Processos?</h2>
          <p>A automação de processos é a tecnologia que permite executar tarefas repetitivas sem intervenção humana, aumentando eficiência e reduzindo erros.</p>
          
          <h3>Benefícios da Automação:</h3>
          <ul>
            <li><strong>Economia de Tempo:</strong> Elimina tarefas manuais repetitivas</li>
            <li><strong>Redução de Erros:</strong> Minimiza falhas humanas</li>
            <li><strong>Escalabilidade:</strong> Permite crescimento sem aumento proporcional de recursos</li>
            <li><strong>Consistência:</strong> Garante execução padronizada</li>
          </ul>

          <h3>Por que escolher o n8n?</h3>
          <p>O n8n é uma plataforma de automação visual que permite criar fluxos complexos sem programação, oferecendo:</p>
          <ul>
            <li>Interface visual intuitiva</li>
            <li>Mais de 400 integrações nativas</li>
            <li>Código aberto e self-hosted</li>
            <li>Flexibilidade para customizações</li>
          </ul>
        `,
        script: `
INTRODUÇÃO (0:00 - 2:00)
- Apresentação pessoal e boas-vindas
- Visão geral do que será abordado na aula
- Importância da automação no mundo atual

CONCEITOS FUNDAMENTAIS (2:00 - 15:00)
- Definição de automação de processos
- Exemplos práticos do dia a dia
- ROI da automação em negócios
- Diferença entre automação e IA

O QUE É O N8N (15:00 - 30:00)
- História e filosofia do n8n
- Comparação com outras ferramentas (Zapier, Microsoft Power Automate)
- Vantagens do código aberto
- Casos de uso reais

DEMONSTRAÇÃO PRÁTICA (30:00 - 40:00)
- Acesso à interface do n8n
- Visão geral dos componentes principais
- Exemplo simples de automação

CONCLUSÃO (40:00 - 45:00)
- Recapitulação dos pontos principais
- Preparação para a próxima aula
- Exercício proposto
        `,
        exercise: "Identifique 3 processos repetitivos em sua rotina pessoal ou profissional que poderiam ser automatizados. Descreva cada processo e pense em como uma automação poderia ajudar."
      },
      {
        id: "1-2",
        title: "Instalação e Configuração do n8n",
        duration: "55 min",
        type: "Vídeo-aula",
        description: "Aprenda a instalar o n8n localmente e na nuvem, configurando seu ambiente de desenvolvimento.",
        content: `
          <h2>Opções de Instalação do n8n</h2>
          
          <h3>1. n8n Cloud (Recomendado para iniciantes)</h3>
          <p>A opção mais simples para começar, sem necessidade de configuração técnica.</p>
          <ul>
            <li>Acesse <a href="https://n8n.cloud" target="_blank">n8n.cloud</a></li>
            <li>Crie sua conta gratuita</li>
            <li>Comece a usar imediatamente</li>
          </ul>

          <h3>2. Instalação Local com npm</h3>
          <p>Para usuários que querem controle total sobre seus dados.</p>
          <pre><code>
# Instalar n8n globalmente
npm install n8n -g

# Iniciar n8n
n8n start
          </code></pre>

          <h3>3. Docker (Recomendado para produção)</h3>
          <pre><code>
# Executar n8n com Docker
docker run -it --rm --name n8n -p 5678:5678 n8nio/n8n

# Com persistência de dados
docker run -it --rm --name n8n -p 5678:5678 -v ~/.n8n:/home/node/.n8n n8nio/n8n
          </code></pre>

          <h3>Configurações Iniciais</h3>
          <ul>
            <li>Configuração de usuário e senha</li>
            <li>Configuração de timezone</li>
            <li>Configuração de webhook URL</li>
            <li>Configuração de credenciais</li>
          </ul>
        `,
        script: `
INTRODUÇÃO (0:00 - 3:00)
- Recapitulação da aula anterior
- Objetivos desta aula
- Visão geral das opções de instalação

N8N CLOUD (3:00 - 15:00)
- Demonstração do cadastro
- Tour pela interface
- Vantagens e limitações
- Quando usar esta opção

INSTALAÇÃO LOCAL (15:00 - 35:00)
- Pré-requisitos (Node.js, npm)
- Processo de instalação passo a passo
- Primeiro acesso e configuração
- Resolução de problemas comuns

DOCKER (35:00 - 45:00)
- Quando usar Docker
- Comandos básicos
- Configuração de volumes
- Backup e restore

CONFIGURAÇÕES INICIAIS (45:00 - 52:00)
- Configurações essenciais
- Segurança básica
- Configuração de webhook

CONCLUSÃO (52:00 - 55:00)
- Verificação da instalação
- Próximos passos
- Exercício prático
        `,
        exercise: "Instale o n8n usando a opção que preferir (Cloud ou local) e faça o primeiro acesso. Explore a interface por 10 minutos e anote 3 elementos que chamaram sua atenção."
      },
      {
        id: "1-3",
        title: "Interface e Componentes do n8n",
        duration: "40 min",
        type: "Vídeo-aula",
        description: "Conheça em detalhes a interface do n8n e seus principais componentes.",
        content: `
          <h2>Anatomia da Interface do n8n</h2>
          
          <h3>1. Barra de Navegação Superior</h3>
          <ul>
            <li><strong>Logo n8n:</strong> Retorna à página inicial</li>
            <li><strong>Nome do Workflow:</strong> Clique para editar</li>
            <li><strong>Botões de Ação:</strong> Save, Execute, Settings</li>
            <li><strong>Menu do Usuário:</strong> Configurações da conta</li>
          </ul>

          <h3>2. Painel Lateral Esquerdo</h3>
          <ul>
            <li><strong>Workflows:</strong> Lista de todos os fluxos</li>
            <li><strong>Credentials:</strong> Gerenciamento de credenciais</li>
            <li><strong>Executions:</strong> Histórico de execuções</li>
            <li><strong>Settings:</strong> Configurações globais</li>
          </ul>

          <h3>3. Canvas Principal</h3>
          <ul>
            <li><strong>Área de Trabalho:</strong> Onde você constrói os fluxos</li>
            <li><strong>Zoom Controls:</strong> Controles de zoom</li>
            <li><strong>Minimap:</strong> Visão geral do workflow</li>
          </ul>

          <h3>4. Painel de Nós</h3>
          <ul>
            <li><strong>Trigger Nodes:</strong> Iniciam o workflow</li>
            <li><strong>Regular Nodes:</strong> Executam ações</li>
            <li><strong>Search:</strong> Busca por nós específicos</li>
          </ul>

          <h3>5. Painel de Configuração</h3>
          <ul>
            <li><strong>Node Settings:</strong> Configurações do nó selecionado</li>
            <li><strong>Parameters:</strong> Parâmetros específicos</li>
            <li><strong>Test:</strong> Teste individual do nó</li>
          </ul>
        `,
        script: `
INTRODUÇÃO (0:00 - 2:00)
- Objetivos da aula
- Importância de conhecer a interface

TOUR GERAL (2:00 - 8:00)
- Visão panorâmica da interface
- Principais áreas e suas funções
- Navegação básica

BARRA SUPERIOR (8:00 - 12:00)
- Funcionalidades da barra superior
- Atalhos de teclado
- Configurações rápidas

PAINEL LATERAL (12:00 - 18:00)
- Navegação entre seções
- Organização de workflows
- Gerenciamento de credenciais

CANVAS DE TRABALHO (18:00 - 28:00)
- Área de construção
- Controles de zoom e navegação
- Seleção e manipulação de nós

PAINEL DE NÓSPAINEL DE CONFIGURAÇÃO (28:00 - 35:00)
- Busca e adição de nós
- Categorias de nós
- Configuração detalhada

DICAS DE PRODUTIVIDADE (35:00 - 38:00)
- Atalhos úteis
- Organização do workspace
- Boas práticas de interface

CONCLUSÃO (38:00 - 40:00)
- Recapitulação
- Preparação para próxima aula
        `,
        exercise: "Navegue pela interface do n8n e identifique onde estão localizados: 1) Lista de workflows, 2) Histórico de execuções, 3) Configurações de credenciais, 4) Área para adicionar novos nós."
      },
      {
        id: "1-4",
        title: "Criando seu Primeiro Workflow",
        duration: "50 min",
        type: "Vídeo-aula",
        description: "Construa seu primeiro fluxo de trabalho simples no n8n.",
        content: `
          <h2>Construindo seu Primeiro Workflow</h2>
          
          <h3>Projeto: Notificação de E-mail para Slack</h3>
          <p>Vamos criar um workflow que monitora e-mails importantes e envia notificações para o Slack.</p>

          <h3>Componentes Necessários:</h3>
          <ol>
            <li><strong>Trigger:</strong> Manual Trigger (para teste)</li>
            <li><strong>Ação 1:</strong> Set Node (simular dados de e-mail)</li>
            <li><strong>Ação 2:</strong> Slack Node (enviar notificação)</li>
          </ol>

          <h3>Passo a Passo:</h3>
          
          <h4>1. Criar Novo Workflow</h4>
          <ul>
            <li>Clique em "New Workflow"</li>
            <li>Nomeie como "Email para Slack"</li>
          </ul>

          <h4>2. Adicionar Manual Trigger</h4>
          <ul>
            <li>Clique no "+" para adicionar nó</li>
            <li>Busque por "Manual Trigger"</li>
            <li>Adicione ao canvas</li>
          </ul>

          <h4>3. Configurar Set Node</h4>
          <ul>
            <li>Adicione um Set Node</li>
            <li>Configure os dados do e-mail simulado</li>
            <li>Defina campos: sender, subject, body</li>
          </ul>

          <h4>4. Adicionar Slack Node</h4>
          <ul>
            <li>Adicione o nó do Slack</li>
            <li>Configure a credencial do Slack</li>
            <li>Defina canal e mensagem</li>
          </ul>

          <h4>5. Conectar e Testar</h4>
          <ul>
            <li>Conecte os nós em sequência</li>
            <li>Execute o workflow</li>
            <li>Verifique o resultado no Slack</li>
          </ul>
        `,
        script: `
INTRODUÇÃO (0:00 - 3:00)
- Objetivos da aula prática
- Visão geral do projeto
- Preparação do ambiente

PLANEJAMENTO (3:00 - 8:00)
- Definição do problema
- Escolha dos nós necessários
- Fluxo lógico do processo

CRIAÇÃO DO WORKFLOW (8:00 - 15:00)
- Novo workflow
- Configurações iniciais
- Organização do canvas

MANUAL TRIGGER (15:00 - 20:00)
- Adição do trigger
- Configurações básicas
- Teste inicial

SET NODE (20:00 - 30:00)
- Simulação de dados
- Configuração de campos
- Estrutura JSON

SLACK INTEGRATION (30:00 - 42:00)
- Configuração de credenciais
- Configuração do nó Slack
- Mapeamento de dados

TESTE E DEBUG (42:00 - 47:00)
- Execução do workflow
- Análise de resultados
- Resolução de problemas

CONCLUSÃO (47:00 - 50:00)
- Recapitulação do aprendizado
- Variações possíveis
- Próximos passos
        `,
        exercise: "Crie uma variação do workflow que envie uma mensagem para um canal diferente do Slack quando o e-mail contiver a palavra 'urgente' no assunto."
      }
    ],
    project: {
      title: "Sistema de Alerta de E-mails Importantes",
      description: "Construa um sistema completo que monitora sua caixa de entrada e envia alertas personalizados para diferentes canais baseado na importância do e-mail."
    }
  },
  {
    id: 2,
    title: "Manipulação de Dados e Integrações Essenciais",
    description: "Domine tipos de dados, transformações e integrações com Google Sheets e Notion",
    duration: "4h 15min",
    status: "Disponível",
    objectives: [
      "Compreender tipos de dados e estruturas JSON no n8n",
      "Dominar transformações e manipulações de dados",
      "Integrar com Google Sheets para automação de planilhas",
      "Conectar e automatizar processos com Notion",
      "Implementar lógica condicional e loops"
    ],
    lessons: [
      {
        id: "2-1",
        title: "Entendendo Dados no n8n",
        duration: "45 min",
        type: "Vídeo-aula",
        description: "Aprenda como o n8n trabalha com dados, estruturas JSON e passagem de informações entre nós.",
        content: `
          <h2>Como o n8n Trabalha com Dados</h2>
          
          <h3>Estrutura de Dados no n8n</h3>
          <p>O n8n trabalha com dados em formato JSON, organizados em itens que fluem entre os nós.</p>

          <h4>Anatomia de um Item:</h4>
          <pre><code>
{
  "json": {
    "nome": "João Silva",
    "email": "joao@email.com",
    "idade": 30
  },
  "binary": {},
  "pairedItem": {
    "item": 0
  }
}
          </code></pre>

          <h3>Tipos de Dados Suportados:</h3>
          <ul>
            <li><strong>String:</strong> Texto simples</li>
            <li><strong>Number:</strong> Números inteiros e decimais</li>
            <li><strong>Boolean:</strong> true/false</li>
            <li><strong>Array:</strong> Lista de valores</li>
            <li><strong>Object:</strong> Estruturas complexas</li>
            <li><strong>Binary:</strong> Arquivos e imagens</li>
          </ul>

          <h3>Referenciando Dados:</h3>
          <p>Use expressões para acessar dados de nós anteriores:</p>
          <ul>
            <li><code>{{ $json.campo }}</code> - Acessa campo do item atual</li>
            <li><code>{{ $node["Nome do Nó"].json.campo }}</code> - Acessa campo de nó específico</li>
            <li><code>{{ $items[0].json.campo }}</code> - Acessa primeiro item</li>
          </ul>

          <h3>Transformações Básicas:</h3>
          <ul>
            <li><strong>Set Node:</strong> Criar/modificar campos</li>
            <li><strong>Function Node:</strong> JavaScript personalizado</li>
            <li><strong>Code Node:</strong> Python ou JavaScript</li>
          </ul>
        `,
        exercise: "Crie um workflow com Set Node que transforme dados de entrada (nome, sobrenome) em um objeto com nome completo e email gerado automaticamente."
      },
      {
        id: "2-2",
        title: "Transformações com Set e Function Nodes",
        duration: "55 min",
        type: "Vídeo-aula",
        description: "Domine as transformações de dados usando Set Node e Function Node para manipulações avançadas.",
        exercise: "Implemente uma função que calcule desconto progressivo baseado no valor da compra e categorize clientes por faixa de valor."
      },
      {
        id: "2-3",
        title: "Integração com Google Sheets",
        duration: "50 min",
        type: "Vídeo-aula",
        description: "Aprenda a conectar o n8n com Google Sheets para automação de planilhas.",
        exercise: "Crie um sistema que leia dados de uma planilha, processe informações e escreva resultados em outra aba."
      },
      {
        id: "2-4",
        title: "Automação com Notion",
        duration: "45 min",
        type: "Vídeo-aula",
        description: "Integre o n8n com Notion para automatizar bases de conhecimento e bancos de dados.",
        exercise: "Desenvolva um workflow que sincronize tarefas entre diferentes bases do Notion baseado em status."
      },
      {
        id: "2-5",
        title: "Lógica Condicional e Loops",
        duration: "40 min",
        type: "Vídeo-aula",
        description: "Implemente lógica condicional e loops para criar automações mais inteligentes.",
        exercise: "Construa um workflow com múltiplas condições que processe uma lista de clientes aplicando regras diferentes para cada segmento."
      }
    ],
    project: {
      title: "Dashboard Automatizado de Vendas",
      description: "Crie um sistema que coleta dados de vendas de múltiplas fontes, processa e atualiza automaticamente um dashboard no Google Sheets e Notion."
    }
  },
  {
    id: 3,
    title: "Automações Avançadas e Casos de Uso Empresariais",
    description: "Construa fluxos complexos para e-commerce, CRM e comunicação automatizada",
    duration: "5h 20min",
    status: "Disponível",
    objectives: [
      "Implementar automações complexas com múltiplas condições",
      "Integrar sistemas de e-commerce (Shopify, WooCommerce)",
      "Automatizar processos de CRM e vendas",
      "Criar sistemas de comunicação automatizada",
      "Gerenciar erros e exceções em fluxos complexos"
    ],
    lessons: [
      {
        id: "3-1",
        title: "Fluxos Condicionais Avançados",
        duration: "50 min",
        type: "Vídeo-aula",
        description: "Aprenda a criar lógicas complexas com múltiplas condições e ramificações.",
        content: `
          <h2>Lógica Condicional Avançada no n8n</h2>
          
          <h3>IF Node - Condições Simples</h3>
          <p>O nó IF permite criar ramificações baseadas em condições:</p>
          <ul>
            <li><strong>Condição True:</strong> Executa quando a condição é verdadeira</li>
            <li><strong>Condição False:</strong> Executa quando a condição é falsa</li>
          </ul>

          <h3>Switch Node - Múltiplas Condições</h3>
          <p>Para cenários mais complexos, use o Switch Node:</p>
          <pre><code>
// Exemplo de condições no Switch
Rota 1: {{ $json.status === "novo" }}
Rota 2: {{ $json.status === "em_andamento" }}
Rota 3: {{ $json.status === "concluido" }}
Default: Todos os outros casos
          </code></pre>

          <h3>Expressões Condicionais</h3>
          <ul>
            <li><code>{{ $json.valor > 1000 }}</code> - Comparação numérica</li>
            <li><code>{{ $json.email.includes("@empresa.com") }}</code> - Verificação de string</li>
            <li><code>{{ $json.data > new Date().toISOString() }}</code> - Comparação de datas</li>
          </ul>

          <h3>Combinando Condições</h3>
          <pre><code>
// Condição AND
{{ $json.idade >= 18 && $json.pais === "Brasil" }}

// Condição OR
{{ $json.tipo === "premium" || $json.valor > 5000 }}

// Condição complexa
{{ ($json.categoria === "eletrônicos" && $json.valor > 500) || $json.urgente === true }}
          </code></pre>
        `,
        script: `
INTRODUÇÃO (0:00 - 3:00)
- Recapitulação dos conceitos básicos
- Importância da lógica condicional em automações
- Visão geral dos nós condicionais

IF NODE (3:00 - 15:00)
- Configuração básica do IF Node
- Tipos de comparação disponíveis
- Exemplos práticos com dados reais
- Boas práticas de organização

SWITCH NODE (15:00 - 30:00)
- Quando usar Switch vs IF
- Configuração de múltiplas rotas
- Rota padrão (fallback)
- Demonstração com cenário de e-commerce

EXPRESSÕES AVANÇADAS (30:00 - 42:00)
- Sintaxe de expressões no n8n
- Funções JavaScript úteis
- Manipulação de strings e números
- Trabalho com datas e arrays

PROJETO PRÁTICO (42:00 - 50:00)
- Construção de fluxo de aprovação
- Múltiplas condições em cascata
- Teste e debug do fluxo
        `,
        exercise: "Crie um fluxo que classifique leads de vendas em 'Quente', 'Morno' ou 'Frio' baseado em: pontuação > 80 (Quente), pontuação 50-80 (Morno), pontuação < 50 (Frio). Adicione uma rota especial para leads de empresas com mais de 500 funcionários."
      },
      {
        id: "3-2",
        title: "Integração com E-commerce (Shopify)",
        duration: "55 min",
        type: "Vídeo-aula",
        description: "Conecte o n8n com Shopify para automatizar processos de vendas e estoque.",
        content: `
          <h2>Automação de E-commerce com Shopify</h2>
          
          <h3>Configuração da Integração</h3>
          <p>Para conectar o n8n com Shopify, você precisa:</p>
          <ol>
            <li>Criar uma app privada no Shopify Admin</li>
            <li>Obter as credenciais API</li>
            <li>Configurar webhook endpoints</li>
          </ol>

          <h3>Principais Triggers do Shopify</h3>
          <ul>
            <li><strong>Nova Venda:</strong> Dispara quando um pedido é criado</li>
            <li><strong>Produto Atualizado:</strong> Quando estoque ou preço muda</li>
            <li><strong>Cliente Novo:</strong> Quando um cliente se cadastra</li>
            <li><strong>Pagamento Recebido:</strong> Confirmação de pagamento</li>
          </ul>

          <h3>Casos de Uso Comuns</h3>
          
          <h4>1. Notificação de Vendas</h4>
          <p>Envie alertas automáticos para equipe quando há nova venda:</p>
          <ul>
            <li>Slack/Discord para vendas acima de R$ 500</li>
            <li>Email para vendas VIP</li>
            <li>SMS para vendas urgentes</li>
          </ul>

          <h4>2. Gestão de Estoque</h4>
          <ul>
            <li>Alerta quando estoque baixo (< 10 unidades)</li>
            <li>Atualização automática de preços</li>
            <li>Sincronização com ERP externo</li>
          </ul>

          <h4>3. Follow-up de Clientes</h4>
          <ul>
            <li>Email de agradecimento pós-compra</li>
            <li>Pesquisa de satisfação automática</li>
            <li>Ofertas personalizadas baseadas no histórico</li>
          </ul>
        `,
        exercise: "Configure um fluxo que monitore vendas no Shopify e: 1) Envie notificação no Slack para vendas > R$ 1000, 2) Adicione cliente em lista VIP se compra > R$ 2000, 3) Envie email de follow-up 3 dias após a compra."
      },
      {
        id: "3-3",
        title: "Automação de CRM e Vendas",
        duration: "60 min",
        type: "Vídeo-aula",
        description: "Automatize processos de vendas, lead scoring e follow-up de clientes.",
        content: `
          <h2>Automação de Processos de Vendas</h2>
          
          <h3>Lead Scoring Automatizado</h3>
          <p>Sistema de pontuação automática para qualificar leads:</p>
          
          <h4>Critérios de Pontuação:</h4>
          <ul>
            <li><strong>Demográficos:</strong> Cargo (+20), Empresa (+15), Localização (+10)</li>
            <li><strong>Comportamentais:</strong> Visitou pricing (+25), Download material (+15)</li>
            <li><strong>Engajamento:</strong> Abriu email (+5), Clicou link (+10), Respondeu (+20)</li>
          </ul>

          <h3>Funil de Vendas Automatizado</h3>
          
          <h4>Estágio 1: Lead Novo</h4>
          <ul>
            <li>Envio automático de email de boas-vindas</li>
            <li>Adição em sequência de nutrição</li>
            <li>Notificação para SDR se score > 50</li>
          </ul>

          <h4>Estágio 2: Lead Qualificado</h4>
          <ul>
            <li>Agendamento automático de reunião</li>
            <li>Envio de material personalizado</li>
            <li>Criação de oportunidade no CRM</li>
          </ul>

          <h4>Estágio 3: Proposta</h4>
          <ul>
            <li>Geração automática de proposta</li>
            <li>Follow-up programado</li>
            <li>Alertas de vencimento</li>
          </ul>

          <h3>Integrações CRM Populares</h3>
          <ul>
            <li><strong>HubSpot:</strong> Criação de contatos, deals, tarefas</li>
            <li><strong>Pipedrive:</strong> Gestão de pipeline, atividades</li>
            <li><strong>Salesforce:</strong> Leads, oportunidades, relatórios</li>
            <li><strong>RD Station:</strong> Automação de marketing, scoring</li>
          </ul>
        `,
        exercise: "Desenvolva um sistema de lead scoring que: 1) Calcule pontuação baseada em 5 critérios diferentes, 2) Classifique leads em A, B, C, 3) Envie leads A direto para vendedor, 4) Coloque leads B em sequência de nutrição."
      },
      {
        id: "3-4",
        title: "Comunicação Automatizada Multi-canal",
        duration: "45 min",
        type: "Vídeo-aula",
        description: "Configure comunicação automática via email, SMS, WhatsApp e redes sociais.",
        content: `
          <h2>Estratégia de Comunicação Multi-canal</h2>
          
          <h3>Canais de Comunicação</h3>
          
          <h4>Email Marketing</h4>
          <ul>
            <li><strong>Transacional:</strong> Confirmações, recibos, atualizações</li>
            <li><strong>Promocional:</strong> Ofertas, novidades, newsletters</li>
            <li><strong>Comportamental:</strong> Carrinho abandonado, reengajamento</li>
          </ul>

          <h4>SMS</h4>
          <ul>
            <li><strong>Urgente:</strong> Códigos de verificação, alertas críticos</li>
            <li><strong>Lembretes:</strong> Consultas, pagamentos, eventos</li>
            <li><strong>Promocional:</strong> Ofertas flash, cupons limitados</li>
          </ul>

          <h4>WhatsApp Business</h4>
          <ul>
            <li><strong>Suporte:</strong> Atendimento automatizado, FAQ</li>
            <li><strong>Vendas:</strong> Catálogo, pedidos, pagamentos</li>
            <li><strong>Notificações:</strong> Status de pedidos, entregas</li>
          </ul>

          <h3>Regras de Priorização</h3>
          <pre><code>
// Lógica de canal preferencial
if (urgencia === "alta") {
  canal = "SMS + WhatsApp"
} else if (tipo === "promocional") {
  canal = "Email"
} else if (horario === "comercial") {
  canal = "WhatsApp"
} else {
  canal = "Email"
}
          </code></pre>

          <h3>Personalização de Mensagens</h3>
          <ul>
            <li><strong>Segmentação:</strong> Por comportamento, demográfico, histórico</li>
            <li><strong>Timing:</strong> Horário ótimo por canal e perfil</li>
            <li><strong>Conteúdo:</strong> Dinâmico baseado em dados do usuário</li>
            <li><strong>Frequência:</strong> Controle de spam e fadiga</li>
          </ul>
        `,
        exercise: "Crie um sistema de comunicação que: 1) Escolha o canal baseado na urgência e preferência do cliente, 2) Personalize mensagens com dados do CRM, 3) Implemente controle de frequência para evitar spam."
      },
      {
        id: "3-5",
        title: "Tratamento de Erros e Monitoramento",
        duration: "40 min",
        type: "Vídeo-aula",
        description: "Implemente tratamento de erros robusto e monitoramento de automações.",
        content: `
          <h2>Robustez e Confiabilidade em Automações</h2>
          
          <h3>Tipos de Erros Comuns</h3>
          
          <h4>Erros de Conectividade</h4>
          <ul>
            <li>API indisponível temporariamente</li>
            <li>Timeout de requisição</li>
            <li>Limite de rate limiting atingido</li>
          </ul>

          <h4>Erros de Dados</h4>
          <ul>
            <li>Campos obrigatórios ausentes</li>
            <li>Formato de dados incorreto</li>
            <li>Valores fora do range esperado</li>
          </ul>

          <h3>Estratégias de Tratamento</h3>
          
          <h4>1. Try-Catch com Error Trigger</h4>
          <pre><code>
// Configuração de retry automático
{
  "retries": 3,
  "retryInterval": 5000,
  "continueOnFail": true
}
          </code></pre>

          <h4>2. Validação de Dados</h4>
          <ul>
            <li>Verificação de campos obrigatórios</li>
            <li>Validação de formato (email, telefone, CPF)</li>
            <li>Sanitização de dados de entrada</li>
          </ul>

          <h4>3. Fallback e Rotas Alternativas</h4>
          <ul>
            <li>API secundária em caso de falha</li>
            <li>Armazenamento temporário para retry</li>
            <li>Notificação manual quando automação falha</li>
          </ul>

          <h3>Monitoramento e Alertas</h3>
          
          <h4>Métricas Importantes</h4>
          <ul>
            <li><strong>Taxa de Sucesso:</strong> % de execuções bem-sucedidas</li>
            <li><strong>Tempo de Execução:</strong> Performance dos fluxos</li>
            <li><strong>Volume de Dados:</strong> Quantidade processada</li>
            <li><strong>Erros por Tipo:</strong> Categorização de falhas</li>
          </ul>

          <h4>Sistema de Alertas</h4>
          <ul>
            <li>Slack para erros críticos</li>
            <li>Email para relatórios diários</li>
            <li>Dashboard para monitoramento em tempo real</li>
          </ul>
        `,
        exercise: "Implemente um sistema de monitoramento que: 1) Capture e categorize erros, 2) Envie alertas baseados na criticidade, 3) Gere relatório semanal de performance, 4) Tenha retry automático para falhas temporárias."
      },
      {
        id: "3-6",
        title: "Projeto: Sistema de E-commerce Completo",
        duration: "70 min",
        type: "Projeto Prático",
        description: "Construa um sistema completo de automação para e-commerce com todas as funcionalidades aprendidas.",
        content: `
          <h2>Projeto: Automação Completa de E-commerce</h2>
          
          <h3>Objetivo do Projeto</h3>
          <p>Criar um sistema de automação completo que gerencie todo o ciclo de vida de um e-commerce, desde a captação de leads até o pós-venda.</p>

          <h3>Funcionalidades a Implementar</h3>
          
          <h4>1. Captação e Qualificação de Leads</h4>
          <ul>
            <li>Formulário de interesse no site</li>
            <li>Lead scoring automático</li>
            <li>Segmentação por perfil</li>
            <li>Nutrição personalizada</li>
          </ul>

          <h4>2. Processo de Vendas</h4>
          <ul>
            <li>Carrinho abandonado (3 emails + 1 SMS)</li>
            <li>Upsell/Cross-sell baseado em histórico</li>
            <li>Desconto progressivo por tempo</li>
            <li>Notificações de estoque baixo</li>
          </ul>

          <h4>3. Pós-Venda e Fidelização</h4>
          <ul>
            <li>Email de agradecimento personalizado</li>
            <li>Pesquisa de satisfação automática</li>
            <li>Programa de pontos/cashback</li>
            <li>Recomendações baseadas em compras</li>
          </ul>

          <h4>4. Gestão Operacional</h4>
          <ul>
            <li>Atualização automática de estoque</li>
            <li>Relatórios de vendas diários</li>
            <li>Alertas de performance</li>
            <li>Backup de dados críticos</li>
          </ul>

          <h3>Tecnologias Utilizadas</h3>
          <ul>
            <li><strong>E-commerce:</strong> Shopify/WooCommerce</li>
            <li><strong>CRM:</strong> HubSpot/Pipedrive</li>
            <li><strong>Email:</strong> Mailchimp/SendGrid</li>
            <li><strong>SMS:</strong> Twilio</li>
            <li><strong>Analytics:</strong> Google Sheets/Airtable</li>
            <li><strong>Comunicação:</strong> Slack</li>
          </ul>

          <h3>Entregáveis</h3>
          <ol>
            <li>Fluxo principal de automação (.json)</li>
            <li>Documentação técnica</li>
            <li>Templates de email/SMS</li>
            <li>Dashboard de monitoramento</li>
            <li>Guia de troubleshooting</li>
          </ol>
        `,
        exercise: "Desenvolva o sistema completo seguindo as especificações. Teste cada funcionalidade e documente os resultados. Prepare uma apresentação de 10 minutos mostrando o funcionamento do sistema."
      }
    ],
    project: {
      title: "Sistema de E-commerce Automatizado",
      description: "Desenvolva um sistema completo de automação para e-commerce que gerencie leads, vendas, estoque e pós-venda de forma integrada."
    }
  },
  {
    id: 4,
    title: "n8n e IA: Fundamentos de Agentes No-Code",
    description: "Integre modelos de linguagem e crie seus primeiros agentes de IA",
    duration: "4h 45min",
    status: "Disponível",
    objectives: [
      "Compreender conceitos fundamentais de IA e LLMs",
      "Integrar GPT-4 e outros modelos no n8n",
      "Criar agentes de IA para tarefas específicas",
      "Implementar processamento de linguagem natural",
      "Desenvolver chatbots inteligentes"
    ],
    lessons: [
      {
        id: "4-1",
        title: "Introdução à IA e Large Language Models",
        duration: "45 min",
        type: "Vídeo-aula",
        description: "Entenda os conceitos fundamentais de IA, LLMs e como aplicá-los em automações.",
        content: `
          <h2>Fundamentos de Inteligência Artificial</h2>
          
          <h3>O que são Large Language Models (LLMs)?</h3>
          <p>LLMs são modelos de IA treinados em vastas quantidades de texto para compreender e gerar linguagem natural de forma contextual.</p>

          <h3>Principais Modelos Disponíveis</h3>
          
          <h4>OpenAI GPT</h4>
          <ul>
            <li><strong>GPT-4:</strong> Mais avançado, melhor raciocínio</li>
            <li><strong>GPT-3.5-turbo:</strong> Rápido e econômico</li>
            <li><strong>GPT-4-turbo:</strong> Contexto estendido, mais recente</li>
          </ul>

          <h4>Outros Modelos</h4>
          <ul>
            <li><strong>Claude (Anthropic):</strong> Foco em segurança</li>
            <li><strong>Gemini (Google):</strong> Multimodal</li>
            <li><strong>Llama (Meta):</strong> Open source</li>
          </ul>

          <h3>Casos de Uso em Automações</h3>
          
          <h4>Processamento de Texto</h4>
          <ul>
            <li>Análise de sentimento em reviews</li>
            <li>Extração de informações de documentos</li>
            <li>Tradução automática</li>
            <li>Resumo de conteúdo</li>
          </ul>

          <h4>Geração de Conteúdo</h4>
          <ul>
            <li>Emails personalizados</li>
            <li>Descrições de produtos</li>
            <li>Posts para redes sociais</li>
            <li>Relatórios automáticos</li>
          </ul>

          <h4>Assistentes Virtuais</h4>
          <ul>
            <li>Chatbots de atendimento</li>
            <li>Assistentes de vendas</li>
            <li>Suporte técnico automatizado</li>
            <li>Agentes de triagem</li>
          </ul>

          <h3>Conceitos Importantes</h3>
          
          <h4>Prompt Engineering</h4>
          <p>Arte de criar instruções eficazes para LLMs:</p>
          <ul>
            <li><strong>Clareza:</strong> Instruções específicas e diretas</li>
            <li><strong>Contexto:</strong> Informações relevantes para a tarefa</li>
            <li><strong>Exemplos:</strong> Few-shot learning com exemplos</li>
            <li><strong>Formato:</strong> Estrutura de saída desejada</li>
          </ul>

          <h4>Limitações dos LLMs</h4>
          <ul>
            <li>Conhecimento limitado à data de treinamento</li>
            <li>Podem "alucinar" informações</li>
            <li>Sensíveis à formulação do prompt</li>
            <li>Custos por token/requisição</li>
          </ul>
        `,
        exercise: "Teste diferentes prompts com GPT-4 para: 1) Analisar sentimento de reviews de produtos, 2) Extrair informações de contato de emails, 3) Gerar descrições de produtos baseadas em especificações técnicas."
      },
      {
        id: "4-2",
        title: "Configurando OpenAI no n8n",
        duration: "50 min",
        type: "Vídeo-aula",
        description: "Aprenda a configurar e usar a API da OpenAI no n8n para criar automações inteligentes.",
        content: `
          <h2>Integração OpenAI com n8n</h2>
          
          <h3>Configuração Inicial</h3>
          
          <h4>1. Obtendo API Key</h4>
          <ol>
            <li>Acesse <a href="https://platform.openai.com" target="_blank">platform.openai.com</a></li>
            <li>Crie uma conta ou faça login</li>
            <li>Vá em "API Keys" no menu</li>
            <li>Clique em "Create new secret key"</li>
            <li>Copie e guarde a chave com segurança</li>
          </ol>

          <h4>2. Configurando Credenciais no n8n</h4>
          <ul>
            <li>Vá em "Credentials" no n8n</li>
            <li>Clique em "Add Credential"</li>
            <li>Selecione "OpenAI"</li>
            <li>Cole sua API Key</li>
            <li>Teste a conexão</li>
          </ul>

          <h3>Usando o OpenAI Node</h3>
          
          <h4>Parâmetros Principais</h4>
          <ul>
            <li><strong>Model:</strong> gpt-4, gpt-3.5-turbo, etc.</li>
            <li><strong>Prompt:</strong> Sua instrução para a IA</li>
            <li><strong>Max Tokens:</strong> Limite de resposta</li>
            <li><strong>Temperature:</strong> Criatividade (0-1)</li>
            <li><strong>System Message:</strong> Contexto/personalidade</li>
          </ul>

          <h4>Exemplo de Configuração</h4>
          <pre><code>
Model: gpt-4
System Message: "Você é um assistente especializado em e-commerce que analisa reviews de produtos."

Prompt: "Analise o seguinte review e extraia:
1. Sentimento (positivo/negativo/neutro)
2. Principais pontos mencionados
3. Nota de 1-5
4. Sugestões de melhoria

Review: {{ $json.review_text }}"

Temperature: 0.3
Max Tokens: 500
          </code></pre>

          <h3>Boas Práticas</h3>
          
          <h4>Otimização de Custos</h4>
          <ul>
            <li>Use GPT-3.5-turbo para tarefas simples</li>
            <li>Limite max_tokens apropriadamente</li>
            <li>Cache respostas quando possível</li>
            <li>Processe em lotes quando viável</li>
          </ul>

          <h4>Qualidade das Respostas</h4>
          <ul>
            <li>Seja específico nos prompts</li>
            <li>Use exemplos (few-shot)</li>
            <li>Defina formato de saída</li>
            <li>Teste diferentes temperatures</li>
          </ul>

          <h4>Tratamento de Erros</h4>
          <ul>
            <li>Implemente retry para rate limits</li>
            <li>Valide respostas da IA</li>
            <li>Tenha fallbacks para falhas</li>
            <li>Monitore custos e uso</li>
          </ul>
        `,
        exercise: "Configure a integração OpenAI e crie um fluxo que: 1) Receba descrições de produtos, 2) Gere títulos SEO otimizados, 3) Crie descrições marketing, 4) Sugira tags/categorias."
      },
      {
        id: "4-3",
        title: "Criando seu Primeiro Agente de IA",
        duration: "60 min",
        type: "Vídeo-aula",
        description: "Desenvolva um agente de IA completo para análise e resposta automática de emails.",
        content: `
          <h2>Construindo um Agente de IA Inteligente</h2>
          
          <h3>Arquitetura do Agente</h3>
          
          <h4>Componentes Principais</h4>
          <ol>
            <li><strong>Input Processor:</strong> Recebe e processa dados</li>
            <li><strong>Context Builder:</strong> Constrói contexto relevante</li>
            <li><strong>AI Engine:</strong> Processa com LLM</li>
            <li><strong>Output Formatter:</strong> Formata resposta</li>
            <li><strong>Action Executor:</strong> Executa ações</li>
          </ol>

          <h3>Projeto: Agente de Análise de Emails</h3>
          
          <h4>Funcionalidades</h4>
          <ul>
            <li>Classificação automática (vendas, suporte, spam)</li>
            <li>Extração de informações importantes</li>
            <li>Geração de respostas sugeridas</li>
            <li>Priorização por urgência</li>
            <li>Roteamento para departamento correto</li>
          </ul>

          <h4>Fluxo do Agente</h4>
          <pre><code>
1. Email Trigger → Novo email recebido
2. Text Preprocessor → Limpa e formata texto
3. OpenAI Node → Análise inicial
   Prompt: "Analise este email e retorne JSON com:
   {
     'categoria': 'vendas|suporte|administrativo|spam',
     'urgencia': 'alta|media|baixa',
     'sentimento': 'positivo|neutro|negativo',
     'assunto_principal': 'resumo em uma linha',
     'informacoes_extraidas': {
       'nome': '',
       'empresa': '',
       'telefone': '',
       'produto_interesse': ''
     }
   }"

4. Switch Node → Roteamento por categoria
5. OpenAI Node → Geração de resposta
6. Email Node → Envio de resposta
7. CRM Node → Registro da interação
          </code></pre>

          <h3>Prompts Especializados</h3>
          
          <h4>Classificação de Emails</h4>
          <pre><code>
System: "Você é um assistente especializado em classificar emails empresariais."

Prompt: "Classifique este email nas categorias:
- VENDAS: Interesse em produtos/serviços
- SUPORTE: Problemas técnicos ou dúvidas
- ADMINISTRATIVO: Questões contratuais/financeiras
- SPAM: Conteúdo irrelevante ou promocional

Email: {{ $json.body }}

Responda apenas com a categoria."
          </code></pre>

          <h4>Geração de Respostas</h4>
          <pre><code>
System: "Você é um assistente de atendimento profissional e prestativo."

Prompt: "Gere uma resposta profissional para este email:

Email original: {{ $json.body }}
Categoria: {{ $json.categoria }}
Sentimento: {{ $json.sentimento }}

Diretrizes:
- Tom profissional mas amigável
- Responda às questões principais
- Ofereça próximos passos claros
- Máximo 200 palavras"
          </code></pre>

          <h3>Melhorias Avançadas</h3>
          
          <h4>Memória Contextual</h4>
          <ul>
            <li>Histórico de conversas anteriores</li>
            <li>Informações do cliente no CRM</li>
            <li>Preferências e contexto pessoal</li>
          </ul>

          <h4>Aprendizado Contínuo</h4>
          <ul>
            <li>Feedback humano nas respostas</li>
            <li>Análise de efetividade</li>
            <li>Ajuste automático de prompts</li>
          </ul>
        `,
        exercise: "Desenvolva um agente de IA que: 1) Analise emails de suporte, 2) Extraia informações do problema, 3) Consulte base de conhecimento, 4) Gere resposta personalizada, 5) Escale para humano se necessário."
      },
      {
        id: "4-4",
        title: "Processamento de Linguagem Natural",
        duration: "55 min",
        type: "Vídeo-aula",
        description: "Aprenda técnicas avançadas de NLP para análise de texto, sentimento e extração de entidades.",
        content: `
          <h2>Técnicas Avançadas de NLP</h2>
          
          <h3>Análise de Sentimento</h3>
          
          <h4>Níveis de Análise</h4>
          <ul>
            <li><strong>Documento:</strong> Sentimento geral do texto</li>
            <li><strong>Sentença:</strong> Sentimento por frase</li>
            <li><strong>Aspecto:</strong> Sentimento sobre características específicas</li>
          </ul>

          <h4>Prompt para Análise de Sentimento</h4>
          <pre><code>
"Analise o sentimento do seguinte texto e retorne um JSON:

{
  'sentimento_geral': 'positivo|neutro|negativo',
  'confianca': 0.85,
  'aspectos': [
    {
      'aspecto': 'atendimento',
      'sentimento': 'positivo',
      'confianca': 0.9
    }
  ],
  'emocoes': ['satisfacao', 'gratidao'],
  'intensidade': 'alta|media|baixa'
}

Texto: {{ $json.texto }}"
          </code></pre>

          <h3>Extração de Entidades (NER)</h3>
          
          <h4>Tipos de Entidades</h4>
          <ul>
            <li><strong>Pessoas:</strong> Nomes, cargos, profissões</li>
            <li><strong>Organizações:</strong> Empresas, instituições</li>
            <li><strong>Localizações:</strong> Cidades, países, endereços</li>
            <li><strong>Datas/Tempo:</strong> Datas, horários, períodos</li>
            <li><strong>Valores:</strong> Preços, quantidades, percentuais</li>
            <li><strong>Produtos:</strong> Nomes de produtos, modelos</li>
          </ul>

          <h4>Prompt para Extração</h4>
          <pre><code>
"Extraia todas as entidades importantes do texto:

{
  'pessoas': [
    {'nome': 'João Silva', 'cargo': 'Gerente de Vendas'}
  ],
  'empresas': ['Empresa XYZ Ltda'],
  'localizacoes': ['São Paulo', 'Rua das Flores, 123'],
  'datas': ['2024-03-15', 'próxima semana'],
  'valores': [
    {'valor': 1500.00, 'moeda': 'BRL', 'contexto': 'preço do produto'}
  ],
  'produtos': ['Notebook Dell Inspiron'],
  'contatos': [
    {'tipo': 'email', 'valor': 'joao@empresa.com'},
    {'tipo': 'telefone', 'valor': '(11) 99999-9999'}
  ]
}

Texto: {{ $json.texto }}"
          </code></pre>

          <h3>Classificação de Texto</h3>
          
          <h4>Classificação Multi-label</h4>
          <pre><code>
"Classifique este texto nas seguintes categorias (pode ter múltiplas):

Categorias disponíveis:
- RECLAMACAO: Cliente insatisfeito
- ELOGIO: Cliente satisfeito  
- DUVIDA: Pergunta sobre produto/serviço
- SOLICITACAO: Pedido específico
- URGENTE: Requer atenção imediata
- TECNICO: Problema técnico
- COMERCIAL: Interesse em compra
- CANCELAMENTO: Quer cancelar serviço

Retorne JSON:
{
  'categorias': ['RECLAMACAO', 'URGENTE'],
  'confianca_por_categoria': {
    'RECLAMACAO': 0.95,
    'URGENTE': 0.80
  },
  'categoria_principal': 'RECLAMACAO'
}

Texto: {{ $json.texto }}"
          </code></pre>

          <h3>Sumarização de Texto</h3>
          
          <h4>Tipos de Resumo</h4>
          <ul>
            <li><strong>Extrativo:</strong> Seleciona frases importantes</li>
            <li><strong>Abstrativo:</strong> Gera novo texto resumido</li>
            <li><strong>Bullet Points:</strong> Lista de pontos principais</li>
          </ul>

          <h4>Prompt para Sumarização</h4>
          <pre><code>
"Crie um resumo do seguinte texto:

Formato desejado:
{
  'resumo_executivo': 'Resumo em 2-3 frases',
  'pontos_principais': [
    'Ponto 1',
    'Ponto 2', 
    'Ponto 3'
  ],
  'acoes_necessarias': [
    'Ação 1',
    'Ação 2'
  ],
  'palavras_chave': ['palavra1', 'palavra2']
}

Texto original: {{ $json.texto }}"
          </code></pre>

          <h3>Aplicações Práticas</h3>
          
          <h4>Análise de Reviews</h4>
          <ul>
            <li>Sentimento por aspecto do produto</li>
            <li>Identificação de problemas recorrentes</li>
            <li>Extração de sugestões de melhoria</li>
          </ul>

          <h4>Processamento de Tickets</h4>
          <ul>
            <li>Classificação automática por departamento</li>
            <li>Extração de informações técnicas</li>
            <li>Priorização por urgência</li>
          </ul>
        `,
        exercise: "Crie um sistema de análise de feedback que: 1) Extraia entidades importantes, 2) Analise sentimento por aspecto, 3) Classifique por tipo de feedback, 4) Gere resumo executivo, 5) Identifique ações necessárias."
      },
      {
        id: "4-5",
        title: "Chatbots Inteligentes com n8n",
        duration: "65 min",
        type: "Vídeo-aula",
        description: "Desenvolva chatbots conversacionais inteligentes para WhatsApp, Telegram e websites.",
        content: `
          <h2>Construindo Chatbots Conversacionais</h2>
          
          <h3>Arquitetura de Chatbot Inteligente</h3>
          
          <h4>Componentes Essenciais</h4>
          <ol>
            <li><strong>Message Receiver:</strong> Recebe mensagens do usuário</li>
            <li><strong>Intent Classifier:</strong> Identifica intenção do usuário</li>
            <li><strong>Context Manager:</strong> Mantém contexto da conversa</li>
            <li><strong>Response Generator:</strong> Gera respostas com IA</li>
            <li><strong>Action Executor:</strong> Executa ações específicas</li>
            <li><strong>Message Sender:</strong> Envia resposta ao usuário</li>
          </ol>

          <h3>Gerenciamento de Contexto</h3>
          
          <h4>Estrutura de Contexto</h4>
          <pre><code>
{
  "user_id": "12345",
  "conversation_id": "conv_789",
  "current_intent": "product_inquiry",
  "conversation_state": "collecting_requirements",
  "collected_data": {
    "product_category": "notebooks",
    "budget_range": "2000-3000",
    "preferred_brand": null
  },
  "conversation_history": [
    {
      "timestamp": "2024-01-15T10:30:00Z",
      "user_message": "Quero comprar um notebook",
      "bot_response": "Ótimo! Qual sua faixa de preço?",
      "intent": "product_inquiry"
    }
  ],
  "user_profile": {
    "name": "João",
    "previous_purchases": ["mouse", "teclado"],
    "preferences": ["gaming", "alta_performance"]
  }
}
          </code></pre>

          <h4>Prompt com Contexto</h4>
          <pre><code>
System: "Você é um assistente de vendas especializado em tecnologia. Seja prestativo, profissional e use o contexto da conversa."

Prompt: "Contexto da conversa:
- Usuário: {{ $json.user_profile.name }}
- Intenção atual: {{ $json.current_intent }}
- Dados coletados: {{ JSON.stringify($json.collected_data) }}
- Última mensagem: {{ $json.user_message }}

HistHHistórico recente:\n" + $json.conversation_history.slice(-3).map(h => "Usuário: " + h.user_message + "\\nBot: " + h.bot_response).join("\\n") + "\n") + " + "
Gere uma resposta natural e útil. Se precisar de mais informações, faça perguntas específicas."
          </code></pre>

          <h3>Classificação de Intenções</h3>
          
          <h4>Intenções Comuns</h4>
          <ul>
            <li><strong>product_inquiry:</strong> Interesse em produtos</li>
            <li><strong>support_request:</strong> Precisa de ajuda</li>
            <li><strong>order_status:</strong> Status do pedido</li>
            <li><strong>complaint:</strong> Reclamação</li>
            <li><strong>greeting:</strong> Saudação inicial</li>
            <li><strong>goodbye:</strong> Despedida</li>
            <li><strong>small_talk:</strong> Conversa casual</li>
          </ul>

          <h4>Prompt de Classificação</h4>
          <pre><code>
"Classifique a intenção desta mensagem:

Intenções disponíveis:
- product_inquiry: Interesse em produtos/serviços
- support_request: Precisa de ajuda técnica
- order_status: Quer saber status do pedido
- complaint: Reclamação ou problema
- greeting: Saudação ou início de conversa
- price_inquiry: Pergunta sobre preços
- availability: Disponibilidade de produtos

Mensagem: {{ $json.user_message }}
Contexto: {{ $json.conversation_context }}

Retorne JSON:
{
  'intent': 'product_inquiry',
  'confidence': 0.95,
  'entities': {
    'product': 'notebook',
    'budget': '3000'
  }
}"
          </code></pre>

          <h3>Integração Multi-plataforma</h3>
          
          <h4>WhatsApp Business API</h4>
          <ul>
            <li>Webhook para receber mensagens</li>
            <li>Templates para mensagens estruturadas</li>
            <li>Botões e listas interativas</li>
            <li>Mídia (imagens, documentos)</li>
          </ul>

          <h4>Telegram Bot</h4>
          <ul>
            <li>Inline keyboards</li>
            <li>Comandos personalizados</li>
            <li>Grupos e canais</li>
            <li>Callbacks e ações</li>
          </ul>

          <h4>Website Widget</h4>
          <ul>
            <li>Embed JavaScript</li>
            <li>WebSocket para tempo real</li>
            <li>Customização visual</li>
            <li>Integração com CRM</li>
          </ul>

          <h3>Funcionalidades Avançadas</h3>
          
          <h4>Handoff para Humanos</h4>
          <pre><code>
// Condições para transferir para humano
if (
  sentiment === "very_negative" ||
  confidence < 0.6 ||
  user_requests_human ||
  complex_technical_issue
) {
  // Transferir para atendente
  await transferToHuman(conversation_id);
}
          </code></pre>

          <h4>Personalização Dinâmica</h4>
          <ul>
            <li>Respostas baseadas no perfil do usuário</li>
            <li>Recomendações personalizadas</li>
            <li>Horário de funcionamento</li>
            <li>Idioma preferido</li>
          </ul>

          <h4>Analytics e Métricas</h4>
          <ul>
            <li>Taxa de resolução automática</li>
            <li>Satisfação do usuário</li>
            <li>Intenções mais comuns</li>
            <li>Tempo médio de conversa</li>
          </ul>
        `,
        exercise: "Desenvolva um chatbot completo que: 1) Classifique intenções automaticamente, 2) Mantenha contexto da conversa, 3) Integre com base de produtos, 4) Transfira para humano quando necessário, 5) Colete feedback do usuário."
      }
    ],
    project: {
      title: "Assistente Virtual Inteligente",
      description: "Crie um assistente virtual completo que combine análise de texto, geração de respostas e automação de tarefas usando IA."
    }
  },
  {
    id: 5,
    title: "Construindo Agentes de IA Autônomos",
    description: "Desenvolva agentes complexos com LangChain e aplicações estratégicas",
    duration: "5h 10min",
    status: "Disponível",
    objectives: [
      "Dominar conceitos avançados de agentes de IA",
      "Implementar LangChain no n8n",
      "Criar agentes com memória e ferramentas",
      "Desenvolver sistemas multi-agente",
      "Aplicar IA em cenários empresariais complexos"
    ],
    lessons: [
      {
        id: "5-1",
        title: "Conceitos Avançados de Agentes de IA",
        duration: "50 min",
        type: "Vídeo-aula",
        description: "Entenda a arquitetura e funcionamento de agentes de IA autônomos e inteligentes.",
        exercise: "Projete a arquitetura de um agente de IA para análise financeira que tome decisões de investimento baseadas em múltiplas fontes de dados."
      },
      {
        id: "5-2",
        title: "Introdução ao LangChain",
        duration: "60 min",
        type: "Vídeo-aula",
        description: "Aprenda a usar LangChain para criar aplicações de IA mais sofisticadas e modulares.",
        exercise: "Implemente uma cadeia LangChain que processe documentos, extraia informações e gere relatórios estruturados."
      },
      {
        id: "5-3",
        title: "Agentes com Memória e Ferramentas",
        duration: "65 min",
        type: "Vídeo-aula",
        description: "Desenvolva agentes que mantêm contexto histórico e usam ferramentas externas.",
        exercise: "Crie um agente com memória que aprenda preferências do usuário e use APIs externas para buscar informações."
      },
      {
        id: "5-4",
        title: "Sistemas Multi-Agente",
        duration: "55 min",
        type: "Vídeo-aula",
        description: "Construa sistemas onde múltiplos agentes colaboram para resolver problemas complexos.",
        exercise: "Desenvolva um sistema com 3 agentes especializados (pesquisa, análise, redação) que colaborem para criar relatórios de mercado."
      },
      {
        id: "5-5",
        title: "RAG (Retrieval Augmented Generation)",
        duration: "60 min",
        type: "Vídeo-aula",
        description: "Implemente sistemas RAG para que agentes acessem conhecimento específico da empresa.",
        exercise: "Construa um sistema RAG que permita consultas inteligentes sobre documentação técnica da empresa."
      },
      {
        id: "5-6",
        title: "Projeto: Agente de Análise de Negócios",
        duration: "80 min",
        type: "Projeto Prático",
        description: "Desenvolva um agente autônomo completo para análise de dados de negócios e geração de insights.",
        exercise: "Crie um agente que analise dados de vendas, identifique tendências, gere relatórios e sugira ações estratégicas automaticamente."
      }
    ],
    project: {
      title: "Sistema de Agentes Autônomos",
      description: "Desenvolva um sistema completo de agentes de IA que trabalhem em conjunto para automatizar análises complexas de negócios."
    }
  },
  {
    id: 6,
    title: "Otimização, Segurança e Boas Práticas",
    description: "Prepare suas automações para produção com performance e segurança",
    duration: "3h 40min",
    status: "Disponível",
    objectives: [
      "Otimizar performance de automações",
      "Implementar segurança e controle de acesso",
      "Estabelecer monitoramento e alertas",
      "Aplicar boas práticas de desenvolvimento",
      "Preparar sistemas para escala empresarial"
    ],
    lessons: [
      {
        id: "6-1",
        title: "Otimização de Performance",
        duration: "45 min",
        type: "Vídeo-aula",
        description: "Aprenda técnicas para otimizar a velocidade e eficiência das suas automações.",
        exercise: "Analise um workflow lento e implemente 5 otimizações diferentes para melhorar sua performance."
      },
      {
        id: "6-2",
        title: "Segurança e Controle de Acesso",
        duration: "50 min",
        type: "Vídeo-aula",
        description: "Implemente medidas de segurança robustas para proteger dados e sistemas.",
        exercise: "Configure um sistema de segurança completo com autenticação, autorização e auditoria."
      },
      {
        id: "6-3",
        title: "Monitoramento e Alertas",
        duration: "40 min",
        type: "Vídeo-aula",
        description: "Estabeleça sistemas de monitoramento para acompanhar a saúde das automações.",
        exercise: "Implemente um dashboard de monitoramento com alertas automáticos para diferentes tipos de falhas."
      },
      {
        id: "6-4",
        title: "Deployment e Escalabilidade",
        duration: "45 min",
        type: "Vídeo-aula",
        description: "Prepare suas automações para ambientes de produção e alta demanda.",
        exercise: "Configure um ambiente de produção com backup, redundância e escalabilidade automática."
      }
    ],
    project: {
      title: "Sistema de Produção Completo",
      description: "Implemente um sistema de automação enterprise-ready com todas as práticas de segurança, monitoramento e escalabilidade."
    }
  }
];

export const getModuleById = (id) => {
  return courseModules.find(module => module.id === parseInt(id));
};

export const getLessonById = (moduleId, lessonId) => {
  const module = getModuleById(moduleId);
  return module?.lessons.find(lesson => lesson.id === lessonId);
};

