# Meu Projeto

## Descrição

Este projeto é uma aplicação de diagramação interativa construída com **React**, **TypeScript** e **JointJS**. Ele permite criar, editar e gerenciar diagramas com funcionalidades como:

- Drag-and-drop de formas.
- Criação de links entre elementos.
- Suporte a múltiplas abas para diagramas independentes.
- Exibição dinâmica de atributos (como pressão) dos elementos.

## Tecnologias Utilizadas

- **React**: Biblioteca para construção da interface do usuário.
- **TypeScript**: Superset do JavaScript que adiciona tipagem estática.
- **JointJS**: Biblioteca para criação e manipulação de diagramas.
- **SCSS**: Para estilização dos componentes.

## Estrutura do Projeto

```plaintext
src/
├── components/
│   ├── Canvas/          # Componentes relacionados ao canvas do diagrama
│   ├── Diagram/         # Componente principal para renderizar diagramas
│   ├── palette/         # Paleta de formas para drag-and-drop
│   ├── tab/             # Componente para renderizar uma aba individual
│   └── tabs/            # Gerenciador de múltiplas abas
├── factories/           # Lógica centralizada para criação de elementos e abas
├── assets/              # Recursos estáticos como imagens e ícones
└── styles/              # Estilos globais e variáveis SCSS
```

## Como Executar

1. Clone o repositório:

   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra o navegador em [http://localhost:5173](http://localhost:5173).

## Funcionalidades

### Drag-and-Drop

- Arraste formas da paleta para o canvas.
- Conecte formas usando links interativos.
- Quando um objeto sem pressão é conectado a um que tem ele herdara a pressão

### Múltiplas Abas

- Gerencie diagramas independentes em abas separadas.
- Adicione e remova abas dinamicamente.

### Exibição de Atributos

- Clique em um elemento para visualizar seus atributos (como pressão).

- https://www.loom.com/share/cd569100521347959103be7f1effdc30
