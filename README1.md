# Gerador Institucional de Assinaturas de E-mail — Grupo Farias

Este repositório contém o código-fonte da aplicação interna de front-end desenvolvida para a padronização e emissão automatizada de assinaturas de e-mail corporativas das unidades do Grupo Farias. O sistema assegura a conformidade visual da identidade de marca, a centralização dos dados de contato de cada filial e o cumprimento das diretrizes regulatórias da LGPD.

---

## 💻 Arquitetura e Engenharia do Sistema

O projeto foi construído seguindo os padrões de desenvolvimento web moderno, garantindo alta performance, baixa latência e independência de frameworks ou gerenciadores de pacotes externos.

### Recursos Técnicos Implementados
* **Interface Responsiva e Semântica:** Estrutura baseada em HTML5 com estilização avançada via CSS3 (Grid Layout e Flexbox). Aplicação de propriedades de desfoque de fundo (`backdrop-filter`) e regras de opacidade controladas para otimização da experiência visual.
* **Componentização de Dados:** Centralização das informações das filiais (UBF, UAN, UIT, UTP, USJ, UAV, GYN) em um dicionário de dados estruturado no JavaScript, mitigando a duplicidade de código e facilitando manutenções futuras em endereços e ramais.
* **Mecanismo de Escopo de Domínio:** Campo de entrada de e-mail integrado dinamicamente ao sufixo institucional `@grupofarias.com.br`, prevenindo erros de digitação e inconsistências no servidor de mensageria.
* **Segurança Legal Corporativa:** Injeção automatizada de termo de confidencialidade e cláusulas de proteção de dados aderentes à Lei Geral de Proteção de Dados (Lei nº 13.709/2018).

---

## 🛠️ Tecnologias e Dependências

* **Linguagens:** HTML5, CSS3, JavaScript (ECMAScript 6).
* **Tipografia:** Google Sans (distribuída via CDN Google Fonts).
* **Compatibilidade:** Otimizado para renderização de tabelas inline nos principais clientes de e-mail do mercado (Microsoft Outlook, Gmail, Apple Mail).

---

## 🚀 Diretrizes para Implantação e Execução

Por se tratar de uma aplicação puramente Client-Side, o sistema dispensa ambiente de compilação ou servidores de aplicação (Node.js, Apache, etc.).

### Estrutura de Diretórios Obrigatória
Para o correto funcionamento dos scripts e carregamento de assets, mantenha a árvore de arquivos idêntica à estrutura abaixo:

```text
├── index.html          # Estrutura e semântica da aplicação
├── style.css           # Regras de estilo, layout e design responsivo
├── script.js           # Lógica de manipulação do DOM e escopo de dados
└── img/                # Assets gráficos obrigatórios
    ├── Logo_Endosso.png
    └── colheiradeira_pdsl.png