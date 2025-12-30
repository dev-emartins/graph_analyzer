# Analisador de Grafos - React + Vite

Um aplicativo web moderno para criar e analisar grafos utilizando matriz de adjacência, convertido de HTML puro para React com Vite.

## 🚀 Funcionalidades

- **Criação de Grafos**: Suporta grafos direcionais e não direcionais
- **Configuração Interativa**: Interface intuitiva para adicionar vértices e arestas
- **Análise Completa**: 
  - Visualizar matriz de adjacência
  - Lista de adjacências
  - Contar laços
  - Calcular maior e menor grau
  - Verificar multigrafo
  - Identificar grafo simples
  - Encontrar vértices isolados e folhas
  - Verificar grafo completo

## 📋 Pré-requisitos

- Node.js 18+
- npm ou yarn

## 🔧 Instalação

```bash
# Clone ou extraia o projeto
cd graph_analyzer

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

## 📦 Build para Produção

```bash
npm run build
```

## 🏗️ Estrutura do Projeto

```
src/
├── components/
│   ├── EdgeInput.tsx          # Componente para adicionar arestas
│   ├── GraphAnalyzer.tsx      # Componente principal de análise
│   ├── GraphSetup.tsx         # Configuração inicial do grafo
│   ├── GraphTypeSelector.tsx  # Seleção de tipo (direcional/não-direcional)
│   ├── Header.tsx             # Cabeçalho da aplicação
│   ├── LeftPanel.tsx          # Painel esquerdo com informações
│   ├── MessageAlert.tsx       # Componente de alerta/mensagem
│   ├── OperationsMenu.tsx     # Menu de operações do grafo
│   ├── ResultsPanel.tsx       # Painel de resultados
│   └── VertexInput.tsx        # Componente para adicionar vértices
├── App.tsx                    # Componente raiz
├── main.tsx                   # Ponto de entrada
└── index.css                  # Estilos base com Tailwind
```

## 🎨 Tecnologias Utilizadas

- **React 18**: Biblioteca UI
- **Vite**: Build tool rápido
- **Tailwind CSS**: Framework CSS utility-first
- **Font Awesome**: Ícones
- **Lucide React**: Ícones adicionais

## 📝 Como Usar

1. **Iniciar**: Clique em "Direcional" ou "Não Direcional"
2. **Configurar Vértices**: Defina o número de vértices do grafo
3. **Adicionar Arestas**: Especifique origem, destino e peso de cada aresta
4. **Analisar**: Use o menu de operações para diferentes análises
5. **Alternar Modo**: Mude entre visualização de cartões e lista
6. **Reiniciar**: Crie um novo grafo quando desejar