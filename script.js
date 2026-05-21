document.addEventListener("DOMContentLoaded", () => {
  const inputVendas = document.getElementById("vendasDisplay");
  const btnCalcular = document.getElementById("btnCalcular");

  // Escuta a digitação para aplicar a máscara de moeda dinamicamente
  inputVendas.addEventListener("input", (e) => {
    let value = e.target.value;

    // Remove tudo o que não for número
    value = value.replace(/\D/g, "");

    // Impede preenchimento incorreto caso esteja vazio
    if (value === "") {
      e.target.value = "";
      return;
    }

    // Transforma em valor decimal (centavos)
    const options = { minimumFractionDigits: 2, maximumFractionDigits: 2 };
    const result = (parseFloat(value) / 100).toLocaleString("pt-BR", options);

    e.target.value = result;
  });

  // Evento de clique do botão calcular
  btnCalcular.addEventListener("click", calcularComissaoOficial);
});

function calcularComissaoOficial() {
  const inputDisplay = document.getElementById("vendasDisplay").value;
  const divResultado = document.getElementById("resultado");

  if (!inputDisplay) {
    alert("Por favor, insira o valor total das vendas.");
    return;
  }

  // Converte a string formatada "250.000,00" de volta para número limpo (250000.00)
  const vendas = parseFloat(inputDisplay.replace(/\./g, "").replace(",", "."));

  let taxa = 0;

  // Matriz de faixas da Distribuidora baseada no documento oficial
  if (vendas <= 80000) {
    taxa = 0.0; // 0,00%
  } else if (vendas <= 150000) {
    taxa = 0.0041; // 0,41%
  } else if (vendas <= 180000) {
    taxa = 0.0045; // 0,45%
  } else if (vendas <= 220000) {
    taxa = 0.0046; // 0,46%
  } else if (vendas <= 260000) {
    taxa = 0.0047; // 0,47%
  } else if (vendas <= 300000) {
    taxa = 0.0051; // 0,51%
  } else if (vendas <= 350000) {
    taxa = 0.0053; // 0,53%
  } else if (vendas <= 400000) {
    taxa = 0.0054; // 0,54%
  } else if (vendas <= 450000) {
    taxa = 0.0065; // 0,65%
  } else if (vendas <= 500000) {
    taxa = 0.0066; // 0,66%
  } else if (vendas <= 550000) {
    taxa = 0.007; // 0,70%
  } else if (vendas <= 600000) {
    taxa = 0.0075; // 0,75%
  } else {
    taxa = 0.008; // 0,80%
  }

  const valorComissao = vendas * taxa;
  const porcentagemTexto = (taxa * 100).toFixed(2).replace(".", ",") + "%";
  const vendasFormatado = vendas.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  if (taxa === 0) {
    divResultado.innerHTML = `
            <div class="result-row">
                <span>Vendas Totais:</span>
                <strong>R$ ${vendasFormatado}</strong>
            </div>
            <div class="result-row">
                <span>Porcentagem:</span>
                <strong>${porcentagemTexto}</strong>
            </div>
            <div style="margin-top: 12px; text-align: center;">
                <span class="alerta-text">Abaixo da faixa mínima para comissão (R$ 80.001,00).</span>
            </div>
        `;
  } else {
    const comissaoFormatado = valorComissao.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    divResultado.innerHTML = `
            <div class="result-row">
                <span>Vendas Totais:</span>
                <span>R$ ${vendasFormatado}</span>
            </div>
            <div class="result-row">
                <span>Porcentagem Aplicada:</span>
                <strong style="color: var(--primary-color);">${porcentagemTexto}</strong>
            </div>
            <div style="margin-top: 14px; padding-top: 10px; border-top: 2px solid var(--border)">
                <span style="font-weight: 600; font-size: 13px; color: var(--text-muted);">VALOR DA COMISSÃO:</span>
                <span class="final-amount">R$ ${comissaoFormatado}</span>
            </div>
        `;
  }

  divResultado.style.display = "block";
}
