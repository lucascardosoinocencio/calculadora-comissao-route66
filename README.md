# 🏷️ Calculadora de Comissões - Distribuidora Route 66

Uma aplicação web moderna, responsiva e de alta precisão desenvolvida para automatizar o cálculo de comissões dos vendedores da **Distribuidora Route 66**, baseando-se nas diretrizes internas de faturamento da empresa.

---

## 🚀 Demonstração

O projeto está hospedado e pronto para uso no GitHub Pages. 
Acesse o sistema clicando no link abaixo:
👉 [**Visualizar Calculadora Online**](https://lucascardosoinocencio.github.io/calculadora-comissao-route66)

---

## ✨ Funcionalidades

* **Máscara de Moeda em Tempo Real:** O campo de entrada formata automaticamente os números no padrão brasileiro (`R$ 000.000,00`) conforme o usuário digita.
* **Cálculo Automatizado por Faixas:** Identifica instantaneamente o percentual de comissão correspondente com base no faturamento inserido.
* **Validação de Piso Mínimo:** Alerta visual amigável caso o faturamento do vendedor fique abaixo do valor mínimo estipulado para comissionamento.
* **Interface Responsiva (Mobile-Friendly):** Layout moderno, limpo e adaptável para qualquer tamanho de tela (computadores, tablets ou smartphones).

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído utilizando tecnologias web puras (Vanilla Architecture), sem a necessidade de frameworks externos, focando em performance e código limpo:

* **HTML5:** Estruturação semântica da interface.
* **CSS3:** Design moderno utilizando variáveis CSS, transições suaves, efeitos de foco e total responsividade.
* **JavaScript (ES6):** Manipulação dinâmica do DOM, Expressões Regulares (Regex) para a máscara monetária e lógica condicional para as faixas de comissão.
* **Font Awesome:** Biblioteca de ícones vetoriais.

---

## 📁 Estrutura de Arquivos

```text
├── index.html       # Estrutura principal e esqueleto da aplicação
├── style.css        # Estilização, variáveis de cores e regras de layout
├── script.js        # Lógica de negócio, máscara de moeda e cálculos
└── README.md        # Documentação do projeto
