/* =========================================================
   Sua Empresa (demonstração) — bairros para a rota de instalação (aba Instalação da Produção)
   Posição aproximada de cada bairro de exemplo, só para pôr os pedidos em ordem de visita.
   No sistema de verdade entram os bairros da cidade da empresa, e a rota abre no Google Maps.
   ========================================================= */
window.ROTA = {
  cidade: "Sua cidade",
  // Na demonstração os endereços são de exemplo: o botão do Google Maps só explica o que faria
  mapas: false,
  // Saída padrão da rota (dá para trocar na tela; fica guardada no aparelho)
  saida: { endereco: "Rua Exemplo, 100", bairro: "Centro" },
  apelidos: {},
  bairros: {
    "Centro": [-10.0000, -40.0000],
    "Jardim América": [-10.0120, -40.0060],
    "Bela Vista": [-10.0200, -40.0180],
    "Alto da Colina": [-9.9880, -40.0150],
    "Vila Nova": [-10.0050, -39.9820],
    "Jardim das Flores": [-9.9850, -39.9900],
    "Parque Industrial": [-10.0300, -39.9950],
  },
};
