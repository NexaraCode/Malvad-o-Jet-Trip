# Site Malvadão Jet Trip

Site profissional e responsivo para a empresa Malvadão Jet Trip, especializada em locação de jetski e passeios de lancha em Ubatuba - SP.

## 📁 Estrutura de Arquivos
malvadao-jet-trip/
├── index.html # Página principal
├── styles.css # Estilos e design
├── script.js # Funcionalidades JavaScript
├── data.json # Base de dados (serviços, depoimentos, etc.)
├── TERMO_Responsabilidade.pdf # Documento legal
├── README.md # Esta documentação
└── assets/ # Recursos estáticos
├── images/
│ ├── logo.png # Logo da empresa
│ ├── hero-bg.jpg # Imagem de fundo do hero
│ └── favicon.ico # Ícone da página
└── icons/ # Ícones adicionais


## 🛠 Como Editar o Site

### 1. Atualizar Informações de Contato

No arquivo `index.html`, localize e atualize:

- **WhatsApp**: Procure por `5511930954405` e substitua pelo número correto
- **Instagram**: Procure por `@malvadaojettrip` e atualize
- **Facebook**: Procure por `malvadaojettrip` e atualize
- **Endereço**: Procure por "Rua Pedro Cabral Barbosa" e atualize

### 2. Modificar Conteúdo via data.json

O arquivo `data.json` contém a maioria dos conteúdos dinâmicos do site:

#### Serviços
```json
"services": [
  {
    "id": "jetski",
    "title": "Locação de Jetski",
    "description": "Descrição do serviço...",
    "duration": "30-60 min",
    "image": "URL_DA_IMAGEM"
  }
]