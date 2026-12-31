/* ════════════════════════════════════════════════════════════════════════
   LUX — ícones em traço dentro das ferramentas (31/12/2026, pedido do Thiago)

   As telas foram escritas com emoji. Em vez de mexer em centenas de linhas, este
   arquivo desenha o ícone novo no lugar do emoji, na hora em que ele aparece.
   • O emoji continua no texto (invisível): copiar, guardar e devolver o texto de
     um botão funciona igual a antes.
   • Clique atravessa o desenho: quem recebe é o botão.
   • NÃO mexe em conteúdo de cliente: mensagens do Suporte, letras, campos de
     digitação. Lista em FORA. Emoji sem desenho no MAPA fica como está.
   Desligar numa tela = tirar a linha <script src="../js/icones.js…"> dela.
   ════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.__luxIcones) return; window.__luxIcones = true;

  var F = ' fill="currentColor" fill-opacity=".16"';
  var P = ' fill="currentColor" stroke="none"';
  var D = {
    nota: '<path d="M9 17.5V5.2L20 3v12.3"/><circle cx="6.2" cy="17.5" r="2.8"' + F + '/><circle cx="17.2" cy="15.3" r="2.8"' + F + '/>',
    brilho: '<path d="M10.5 4.5 12.3 9.7 17.5 11.5 12.3 13.3 10.5 18.5 8.7 13.3 3.5 11.5 8.7 9.7Z"' + F + '/><path d="M18.5 3v4M16.5 5h4M18.5 17v3.4M16.8 18.7h3.4"/>',
    claquete: '<rect x="3" y="10" width="18" height="10.5" rx="2.2"' + F + '/><path d="M3.4 10 2.9 7.4a1.6 1.6 0 0 1 1.3-1.9L18.6 3l.8 3.9L3.4 10M8 5l2.6 3.7M13 4.1l2.6 3.6"/>',
    mic: '<rect x="8.8" y="2.8" width="6.4" height="11.4" rx="3.2"' + F + '/><path d="M5.3 11.2a6.7 6.7 0 0 0 13.4 0M12 17.9v3.3M8.7 21.2h6.6"/>',
    lixo: '<path d="M4 6.5h16M9 6.5V4.6c0-.8.6-1.4 1.4-1.4h3.2c.8 0 1.4.6 1.4 1.4v1.9"/><path d="M6 6.5 6.9 19c.1 1 .9 1.8 1.9 1.8h6.4c1 0 1.8-.8 1.9-1.8L18 6.5"' + F + '/><path d="M10 11v5.5M14 11v5.5"/>',
    xis: '<path d="M6 6l12 12M18 6 6 18"/>',
    xisbola: '<circle cx="12" cy="12" r="9"' + F + '/><path d="M9 9l6 6M15 9l-6 6"/>',
    certo: '<path d="M4.8 12.6 9.6 17.4 19.4 7"/>',
    certobola: '<circle cx="12" cy="12" r="9"' + F + '/><path d="M8 12.3 10.9 15.2 16.2 9.4"/>',
    alerta: '<path d="M10.4 4.1 2.7 17.6a1.8 1.8 0 0 0 1.6 2.7h15.4a1.8 1.8 0 0 0 1.6-2.7L13.6 4.1a1.8 1.8 0 0 0-3.2 0Z"' + F + '/><path d="M12 9.4v4.4M12 17h.01"/>',
    ampulheta: '<path d="M6 3h12M6 21h12"/><path d="M7.2 3v3.2c0 1.2.5 2.3 1.4 3.1L12 12l3.4-2.7c.9-.8 1.4-1.9 1.4-3.1V3"/><path d="M7.2 21v-3.2c0-1.2.5-2.3 1.4-3.1L12 12l3.4 2.7c.9.8 1.4 1.9 1.4 3.1V21"' + F + '/>',
    tesoura: '<circle cx="6" cy="6.4" r="2.7"' + F + '/><circle cx="6" cy="17.6" r="2.7"' + F + '/><path d="M8.3 7.9 20 16.8M8.3 16.1 20 7.2"/>',
    lapis: '<path d="M4 20l1-4.4L16.3 4.3a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.4 19 4 20Z"' + F + '/><path d="M14.4 6.2l3.4 3.4"/>',
    girar: '<path d="M20.2 11.2A8.3 8.3 0 0 0 5.6 6.7L3.4 9M3.4 4.2V9h4.8"/><path d="M3.8 12.8a8.3 8.3 0 0 0 14.6 4.5l2.2-2.3M20.6 19.8V15h-4.8"/>',
    baixar: '<path d="M12 3.5v11.3M7.4 10.4 12 15l4.6-4.6"/><path d="M4 16.5v1.9c0 1.2.9 2.1 2.1 2.1h11.8c1.2 0 2.1-.9 2.1-2.1v-1.9"/>',
    enviar: '<path d="M12 15.2V3.8M7.4 8.3 12 3.7l4.6 4.6"/><path d="M4 16.5v1.9c0 1.2.9 2.1 2.1 2.1h11.8c1.2 0 2.1-.9 2.1-2.1v-1.9"/>',
    prancheta: '<rect x="5" y="4.6" width="14" height="16.2" rx="2.4"' + F + '/><path d="M9 4.6c0-.9.7-1.6 1.6-1.6h2.8c.9 0 1.6.7 1.6 1.6v1.2H9V4.6ZM9 11h6M9 15h4"/>',
    salvar: '<path d="M5.6 3.5h10.2l4.7 4.7v10.2a2.1 2.1 0 0 1-2.1 2.1H5.6a2.1 2.1 0 0 1-2.1-2.1V5.6a2.1 2.1 0 0 1 2.1-2.1Z"' + F + '/><path d="M7.6 20.5v-6.3h8.8v6.3M7.6 3.5v4.3h6.6"/>',
    pessoa: '<circle cx="12" cy="7.8" r="4"' + F + '/><path d="M4.4 20.4c.7-4 3.8-6.2 7.6-6.2s6.9 2.2 7.6 6.2"/>',
    cantor: '<circle cx="9.6" cy="7.6" r="3.9"' + F + '/><path d="M2.6 20.4c.6-3.9 3.4-6.2 7-6.2 1.1 0 2.1.2 3 .6"/><rect x="16.2" y="10.2" width="3.8" height="6.2" rx="1.9"' + F + '/><path d="M14.4 15.2a3.7 3.7 0 0 0 7.4 0M18.1 18.9v1.9"/>',
    pessoas: '<circle cx="9" cy="8.2" r="3.6"' + F + '/><path d="M2.4 20c.6-3.7 3.2-5.7 6.6-5.7s6 2 6.6 5.7"/><path d="M15.6 4.9a3.5 3.5 0 0 1 0 6.6M17.6 14.7c2.2.7 3.6 2.5 4 5.3"/>',
    parar: '<rect x="6" y="6" width="12" height="12" rx="2.4"' + P + '/>',
    pausa: '<rect x="6.6" y="5.5" width="3.8" height="13" rx="1.4"' + P + '/><rect x="13.6" y="5.5" width="3.8" height="13" rx="1.4"' + P + '/>',
    relogio: '<circle cx="12" cy="12" r="9"' + F + '/><path d="M12 7.2V12l3.2 2"/>',
    historico: '<path d="M3.6 12a8.5 8.5 0 1 0 2.6-6.1L3.6 8.4"/><path d="M3.6 3.8v4.6h4.6M12 7.6V12l3 1.9"/>',
    lupa: '<circle cx="10.8" cy="10.8" r="6.8"' + F + '/><path d="M15.8 15.8 20.6 20.6"/>',
    imagem: '<rect x="3" y="4" width="18" height="16" rx="2.6"' + F + '/><circle cx="8.6" cy="9.4" r="1.7"/><path d="M3.6 17.6 8.8 13l3.3 2.8 3.9-3.9 4.6 4.5"/>',
    camera: '<path d="M8.4 5.2 7 7.4H5.2A2.2 2.2 0 0 0 3 9.6v7.6a2.2 2.2 0 0 0 2.2 2.2h13.6a2.2 2.2 0 0 0 2.2-2.2V9.6a2.2 2.2 0 0 0-2.2-2.2H17l-1.4-2.2H8.4Z"' + F + '/><circle cx="12" cy="13.2" r="3.4"/>',
    cartao: '<rect x="2.8" y="5" width="18.4" height="14" rx="2.6"' + F + '/><path d="M2.8 9.8h18.4M6.6 15h3.6"/>',
    medalha: '<path d="M8.6 14.2 7 21.2l5-2.6 5 2.6-1.6-7"/><circle cx="12" cy="9" r="6"' + F + '/>',
    trofeu: '<path d="M7 3.8h10v6.4a5 5 0 0 1-10 0V3.8Z"' + F + '/><path d="M7 5.6H3.8v1.2A3.6 3.6 0 0 0 7.2 10.4M17 5.6h3.2v1.2a3.6 3.6 0 0 1-3.4 3.6M12 15.2v3M8.4 20.6c0-1.4 1.1-2.4 2.4-2.4h2.4c1.3 0 2.4 1 2.4 2.4H8.4Z"/>',
    menos: '<circle cx="12" cy="12" r="9"' + F + '/><path d="M8 12h8"/>',
    mais: '<circle cx="12" cy="12" r="9"' + F + '/><path d="M8 12h8M12 8v8"/>',
    dividir: '<circle cx="12" cy="12" r="9"' + F + '/><path d="M8 12h8M12 8.3h.01M12 15.7h.01"/>',
    clipe: '<path d="M20 11.4 12.2 19.2a5 5 0 0 1-7.1-7.1l8.2-8.2a3.4 3.4 0 0 1 4.8 4.8l-8.2 8.2a1.7 1.7 0 0 1-2.4-2.4l7.3-7.3"/>',
    filme: '<rect x="3" y="4" width="18" height="16" rx="2.6"' + F + '/><path d="M7.6 4v16M16.4 4v16M3 9.3h4.6M3 14.7h4.6M16.4 9.3H21M16.4 14.7H21"/>',
    paleta: '<path d="M12 3a9 9 0 0 0 0 18c1.3 0 2-.9 2-1.9 0-1.3-1-1.6-1-2.8 0-1 .8-1.7 1.9-1.7h2.2A3.9 3.9 0 0 0 21 10.8C21 6.4 17 3 12 3Z"' + F + '/><path d="M7.4 12h.01M9.4 7.9h.01M14 7.2h.01M17 10.2h.01"/>',
    arquivo: '<path d="M6.6 3h7.2l5 5v10.8a2.2 2.2 0 0 1-2.2 2.2h-10a2.2 2.2 0 0 1-2.2-2.2V5.2A2.2 2.2 0 0 1 6.6 3Z"' + F + '/><path d="M13.6 3.2V8.2h5M8.4 12.8h6.4M8.4 16.6h4.4"/>',
    pasta: '<path d="M3 7.2A2.2 2.2 0 0 1 5.2 5h3.9l2.3 2.6h7.4A2.2 2.2 0 0 1 21 9.8v7a2.2 2.2 0 0 1-2.2 2.2H5.2A2.2 2.2 0 0 1 3 16.8V7.2Z"' + F + '/>',
    som: '<path d="M4.6 9.4h2.8L12 5.4v13.2l-4.6-4H4.6A1.6 1.6 0 0 1 3 13V11a1.6 1.6 0 0 1 1.6-1.6Z"' + F + '/><path d="M15.4 9.2a4 4 0 0 1 0 5.6M18 6.6a7.6 7.6 0 0 1 0 10.8"/>',
    mudo: '<path d="M4.6 9.4h2.8L12 5.4v13.2l-4.6-4H4.6A1.6 1.6 0 0 1 3 13V11a1.6 1.6 0 0 1 1.6-1.6Z"' + F + '/><path d="M16 9.8l4.6 4.6M20.6 9.8 16 14.4"/>',
    fone: '<path d="M4 15v-2.8a8 8 0 0 1 16 0V15"/><rect x="3" y="14" width="4.6" height="6.4" rx="2"' + F + '/><rect x="16.4" y="14" width="4.6" height="6.4" rx="2"' + F + '/>',
    barras: '<rect x="4" y="12" width="4" height="8" rx="1.2"' + F + '/><rect x="10" y="7.5" width="4" height="12.5" rx="1.2"' + F + '/><rect x="16" y="4" width="4" height="16" rx="1.2"' + F + '/>',
    sobe: '<path d="M3.4 17 9.2 11.2 13 15l7.6-7.6M15.2 7.4h5.4v5.4"/>',
    desce: '<path d="M3.4 7 9.2 12.8 13 9l7.6 7.6M15.2 16.6h5.4v-5.4"/>',
    etiqueta: '<path d="M3.4 11.3V5.2c0-1 .8-1.8 1.8-1.8h6.1c.5 0 .9.2 1.3.5l7.4 7.4a1.9 1.9 0 0 1 0 2.7l-6 6a1.9 1.9 0 0 1-2.7 0l-7.4-7.4c-.3-.4-.5-.8-.5-1.3Z"' + F + '/><path d="M8 8h.01"/>',
    cadeado: '<rect x="4.6" y="10.4" width="14.8" height="10.2" rx="2.4"' + F + '/><path d="M7.8 10.4V7.6a4.2 4.2 0 0 1 8.4 0v2.8M12 14.6v2"/>',
    aberto: '<rect x="4.6" y="10.4" width="14.8" height="10.2" rx="2.4"' + F + '/><path d="M7.8 10.4V7.6a4.2 4.2 0 0 1 8.1-1.4M12 14.6v2"/>',
    mascara: '<path d="M4.6 5.2c4.8 1.6 10 1.6 14.8 0v6.4c0 4.7-3 8-7.4 9.2-4.4-1.2-7.4-4.5-7.4-9.2V5.2Z"' + F + '/><path d="M8.2 10.6h1.9M13.9 10.6h1.9M8.8 14.6c1.9 1.7 4.5 1.7 6.4 0"/>',
    mascote: '<path d="M6.4 8.6 5 4.4l4 1.8M17.6 8.6 19 4.4l-4 1.8"/><path d="M12 5.8c4.4 0 7.4 3 7.4 7s-3 7.4-7.4 7.4-7.4-3.4-7.4-7.4 3-7 7.4-7Z"' + F + '/><path d="M9.2 12h.01M14.8 12h.01M9.8 15.8c1.3 1 3.1 1 4.4 0"/>',
    falando: '<circle cx="8.8" cy="8" r="3.9"' + F + '/><path d="M2 20.4c.6-3.9 3.3-6.2 6.8-6.2s6.2 2.3 6.8 6.2"/><path d="M15.6 6.2a3.6 3.6 0 0 1 0 3.8M18.4 4.2a7 7 0 0 1 0 7.8"/>',
    engrenagem: '<circle cx="12" cy="12" r="3"/><path d="M19.2 14.4a1.5 1.5 0 0 0 .3 1.7 1.9 1.9 0 1 1-2.7 2.7 1.5 1.5 0 0 0-2.5 1.1 1.9 1.9 0 0 1-3.8 0 1.5 1.5 0 0 0-2.6-1.1 1.9 1.9 0 1 1-2.7-2.7 1.5 1.5 0 0 0-1-2.6 1.9 1.9 0 0 1 0-3.8 1.5 1.5 0 0 0 1.1-2.6 1.9 1.9 0 1 1 2.7-2.7 1.5 1.5 0 0 0 2.5-1 1.9 1.9 0 0 1 3.8 0 1.5 1.5 0 0 0 2.5 1 1.9 1.9 0 1 1 2.7 2.7 1.5 1.5 0 0 0 1.1 2.6 1.9 1.9 0 0 1 0 3.8 1.5 1.5 0 0 0-1.4.9Z"' + F + '/>',
    controles: '<path d="M4 7h7.2M16.8 7H20M4 17h3.2M12.8 17H20"/><circle cx="14" cy="7" r="2.7"' + F + '/><circle cx="10" cy="17" r="2.7"' + F + '/>',
    joinha: '<path d="M7.4 10.8 11 3.6c1.5 0 2.7 1.2 2.7 2.7v3h4.8a2 2 0 0 1 2 2.4l-1.3 6.8a2.4 2.4 0 0 1-2.4 2H7.4v-9.7Z"' + F + '/><path d="M7.4 10.8H4.8c-.9 0-1.6.7-1.6 1.6v6.5c0 .9.7 1.6 1.6 1.6h2.6"/>',
    calendario: '<rect x="3.6" y="5" width="16.8" height="15.6" rx="2.6"' + F + '/><path d="M3.6 10h16.8M8.2 3v4M15.8 3v4"/>',
    alfinete: '<path d="M8.6 3.4h6.8l-.8 6 3 3.4v1.8H6.4v-1.8l3-3.4-.8-6Z"' + F + '/><path d="M12 14.6v6"/>',
    toque: '<path d="M9.4 12.6V5.2a1.7 1.7 0 0 1 3.4 0v5.4l4.7.9a2.4 2.4 0 0 1 1.9 2.7l-.5 3.6a3.4 3.4 0 0 1-3.4 2.9h-3.2c-1.1 0-2.1-.5-2.8-1.4l-4-5.2a1.6 1.6 0 0 1 2.4-2.1l1.5 1.4"' + F + '/>',
    loja: '<path d="M4.8 11v7.6c0 1.1.9 2 2 2h10.4a2 2 0 0 0 2-2V11"/><path d="M4.6 3.8h14.8l1.8 5a2.9 2.9 0 0 1-5.6 1.2 2.9 2.9 0 0 1-3.6 1.7A2.9 2.9 0 0 1 8.4 10a2.9 2.9 0 0 1-5.6-1.2l1.8-5Z"' + F + '/><path d="M9.8 20.6v-5h4.4v5"/>',
    carteira: '<path d="M4.8 6.4h13a2.2 2.2 0 0 1 2.2 2.2v9a2.2 2.2 0 0 1-2.2 2.2H5.6a2.2 2.2 0 0 1-2.2-2.2V6a2 2 0 0 1 2-2h11"' + F + '/><path d="M20 11.2h-4a2 2 0 0 0 0 4h4"/>',
    megafone: '<path d="M4.6 9.6h3.6l9.4-4.8v14.4l-9.4-4.8H4.6A1.6 1.6 0 0 1 3 12.8v-1.6a1.6 1.6 0 0 1 1.6-1.6Z"' + F + '/><path d="M7.4 14.4l1.4 5.4h2.6l-1.4-4.6M20.4 10v4"/>',
    vazio: '<path d="M3 13.4 6 5.8A2 2 0 0 1 7.8 4.6h8.4A2 2 0 0 1 18 5.8l3 7.6v4.2a2.2 2.2 0 0 1-2.2 2.2H5.2A2.2 2.2 0 0 1 3 17.6v-4.2Z"' + F + '/><path d="M3 13.4h5.2c.4 1.7 1.8 2.8 3.8 2.8s3.4-1.1 3.8-2.8H21"/>',
    raio: '<path d="M13.2 2.8 4.6 13.4h6.2l-1 7.8 8.6-10.6h-6.2l1-7.8Z"' + F + '/>',
    diamante: '<path d="M6.8 4h10.4L21 9.4 12 20.4 3 9.4 6.8 4Z"' + F + '/><path d="M3 9.4h18M9 9.4l3 11 3-11L12 4 9 9.4Z"/>',
    presente: '<rect x="4.4" y="11.6" width="15.2" height="9" rx="1.8"' + F + '/><rect x="3" y="7.6" width="18" height="4" rx="1.2"/><path d="M12 7.6v13M12 7.6C9.6 7.6 7.4 6.8 7.4 5c0-2.6 3.8-2.4 4.6 2.6.8-5 4.6-5.2 4.6-2.6 0 1.8-2.2 2.6-4.6 2.6Z"/>',
    recibo: '<path d="M5.4 3.4 7.6 5l2.2-1.6L12 5l2.2-1.6L16.4 5l2.2-1.6v17.2L16.4 19l-2.2 1.6L12 19l-2.2 1.6L7.6 19l-2.2 1.6V3.4Z"' + F + '/><path d="M8.8 9.8h6.4M8.8 14h4.4"/>',
    broto: '<path d="M12 20.6V12"/><path d="M12 13.4C12 9.4 9 7 4 7c0 4.4 3 6.6 8 6.4Z"' + F + '/><path d="M12 11.4C12 7 15 4.2 20 4.2c0 4.8-3 7.4-8 7.2Z"' + F + '/>',
    alvo: '<circle cx="12" cy="12" r="9"' + F + '/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"' + P + '/>',
    balao: '<path d="M4 5.4A2.2 2.2 0 0 1 6.2 3.2h11.6A2.2 2.2 0 0 1 20 5.4v8.4a2.2 2.2 0 0 1-2.2 2.2h-6.6l-4.6 4.2V16h-.4A2.2 2.2 0 0 1 4 13.8V5.4Z"' + F + '/><path d="M8.2 8h7.6M8.2 11.6h4.6"/>',
    caixa: '<path d="M12 3 20 7.2v9.6L12 21l-8-4.2V7.2L12 3Z"' + F + '/><path d="M4.2 7.3 12 11.5l7.8-4.2M12 11.5V21"/>',
    lampada: '<path d="M12 3a6.4 6.4 0 0 0-3.8 11.5c.7.6 1.1 1.2 1.2 2.1h5.2c.1-.9.5-1.5 1.2-2.1A6.4 6.4 0 0 0 12 3Z"' + F + '/><path d="M9.6 19h4.8M10.6 21.2h2.8"/>',
    ajuda: '<circle cx="12" cy="12" r="9"' + F + '/><path d="M9.6 9.6c.2-1.4 1.2-2.2 2.5-2.2 1.4 0 2.4.9 2.4 2.1 0 1.8-2.4 1.9-2.4 3.8M12.1 16.6h.01"/>',
    olho: '<path d="M2.6 12S6 5.6 12 5.6 21.4 12 21.4 12 18 18.4 12 18.4 2.6 12 2.6 12Z"' + F + '/><circle cx="12" cy="12" r="2.8"/>',
    figurinha: '<path d="M6 3.4h12A2.6 2.6 0 0 1 20.6 6v8l-6.6 6.6H6A2.6 2.6 0 0 1 3.4 18V6A2.6 2.6 0 0 1 6 3.4Z"' + F + '/><path d="M20.4 14.2h-4a2.2 2.2 0 0 0-2.2 2.2v4M8.8 9.2h.01M14.4 9.2h.01M8.6 12.8c1.4 1.4 3.6 1.6 5.2.6"/>',
    regua: '<path d="M4 20 4 6.2 17.8 20H4Z"' + F + '/><path d="M8 16.2v-2.6l2.6 2.6H8Z"/>',
    comprimir: '<path d="M4 9.2h5.2V4M20 9.2h-5.2V4M4 14.8h5.2V20M20 14.8h-5.2V20"/>',
    celular: '<rect x="6.4" y="2.8" width="11.2" height="18.4" rx="2.6"' + F + '/><path d="M10.8 18.2h2.4"/>',
    elo: '<path d="M10 14a4 4 0 0 0 5.7 0l3.2-3.2a4 4 0 0 0-5.7-5.7l-1.4 1.4"/><path d="M14 10a4 4 0 0 0-5.7 0l-3.2 3.2a4 4 0 0 0 5.7 5.7l1.4-1.4"/>',
    sino: '<path d="M6 10.4a6 6 0 0 1 12 0c0 4.6 1.8 6.2 1.8 6.2H4.2S6 15 6 10.4Z"' + F + '/><path d="M10.2 20a2 2 0 0 0 3.6 0"/>',
    chave: '<circle cx="8" cy="15.6" r="4.2"' + F + '/><path d="M11 12.6 19.6 4M16.4 7.2l2.6 2.6"/>',
    estrela: '<path d="M12 3.4l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.6l5.9-.8L12 3.4Z"' + F + '/>',
    coracao: '<path d="M12 20.2S3.6 15.4 3.6 9.4A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.4 2.6c0 6-8.4 10.8-8.4 10.8Z"' + F + '/>',
    varinha: '<path d="M4 20 14.6 9.4M12.8 7.6l3.6 3.6"/><path d="M17.6 3v3.6M15.8 4.8h3.6M20 11.4v2.8M18.6 12.8h2.8M9.4 3.4v2.8M8 4.8h2.8"/>',
    grade: '<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="2.6"' + F + '/><path d="M12 3.6v16.8M3.6 12h16.8"/>',
    casa: '<path d="M4 11 12 4l8 7v7.4a2.2 2.2 0 0 1-2.2 2.2H6.2A2.2 2.2 0 0 1 4 18.4V11Z"' + F + '/><path d="M9.8 20.6v-5.4h4.4v5.4"/>',
    apagar: '<path d="M8.6 5h10a2.2 2.2 0 0 1 2.2 2.2v9.6a2.2 2.2 0 0 1-2.2 2.2h-10L2.8 12 8.6 5Z"' + F + '/><path d="M11.4 9.4l5.2 5.2M16.6 9.4l-5.2 5.2"/>',
    mapa: '<path d="M12 21s7-6 7-11.4A7 7 0 0 0 5 9.6C5 15 12 21 12 21Z"' + F + '/><circle cx="12" cy="9.8" r="2.4"/>'
  };

  // emoji → desenho (sem o seletor de variação FE0F; ele é aceito à parte)
  var MAPA = {
    '🎵': 'nota', '🎶': 'nota', '🎼': 'nota', '✨': 'brilho', '✦': 'brilho', '🎬': 'claquete', '🎤': 'mic', '🎙': 'mic',
    '🗑': 'lixo', '✕': 'xis', '✖': 'xis', '✗': 'xis', '✘': 'xis', '❌': 'xisbola', '🚫': 'xisbola', '⛔': 'xisbola',
    '✓': 'certo', '✔': 'certo', '✅': 'certobola', '⚠': 'alerta', '⏳': 'ampulheta', '⌛': 'ampulheta',
    '✂': 'tesoura', '✏': 'lapis', '✎': 'lapis', '✍': 'lapis', '📝': 'lapis', '🔄': 'girar', '🔁': 'girar',
    '⬇': 'baixar', '📥': 'baixar', '⬆': 'enviar', '📤': 'enviar', '📋': 'prancheta', '💾': 'salvar',
    '👤': 'pessoa', '🧑': 'pessoa', '🕺': 'pessoa', '🙂': 'pessoa', '🧑\u200d🎤': 'cantor', '👥': 'pessoas', '⏹': 'parar', '⏸': 'pausa',
    '⏱': 'relogio', '🕚': 'relogio', '⏰': 'relogio', '🕐': 'relogio', '📜': 'historico', '🔍': 'lupa', '🔎': 'lupa',
    '🖼': 'imagem', '📷': 'camera', '📸': 'camera', '💳': 'cartao', '🥇': 'medalha', '🥈': 'medalha', '🥉': 'medalha', '🏆': 'trofeu',
    '➖': 'menos', '🟢': 'mais', '➕': 'mais', '➗': 'dividir', '📎': 'clipe', '🎞': 'filme', '🎥': 'filme', '📹': 'filme', '🎨': 'paleta',
    '📄': 'arquivo', '📕': 'arquivo', '📁': 'pasta', '📂': 'pasta', '🔊': 'som', '🔇': 'mudo', '🎧': 'fone',
    '📊': 'barras', '📈': 'sobe', '📉': 'desce', '🏷': 'etiqueta', '🔒': 'cadeado', '🔐': 'cadeado', '🔓': 'aberto',
    '🎭': 'mascara', '🍢': 'mascote', '🐶': 'mascote', '🤖': 'cantor', '🗣': 'falando', '⚙': 'engrenagem', '🛠': 'engrenagem', '🔧': 'engrenagem', '🎛': 'controles',
    '👍': 'joinha', '📅': 'calendario', '🗓': 'calendario', '📌': 'alfinete', '📍': 'mapa', '👆': 'toque', '🏪': 'loja', '🏢': 'loja', '💰': 'carteira', '💵': 'carteira',
    '📢': 'megafone', '📣': 'megafone', '📭': 'vazio', '📬': 'vazio', '⚡': 'raio', '💎': 'diamante', '🎅': 'presente', '🎁': 'presente',
    '🧾': 'recibo', '🌱': 'broto', '🎯': 'alvo', '💬': 'balao', '📦': 'caixa', '💡': 'lampada', '❔': 'ajuda', '❓': 'ajuda', '👁': 'olho', '🧩': 'figurinha',
    '📐': 'regua', '🗜': 'comprimir', '📱': 'celular', '🔗': 'elo', '🔔': 'sino', '🔑': 'chave', '⭐': 'estrela', '🌟': 'estrela',
    '❤': 'coracao', '💛': 'coracao', '🪄': 'varinha', '🔲': 'grade', '🚧': 'engrenagem', '📲': 'celular', '🏠': 'casa', '⌫': 'apagar'
  };
  var CORES = { '🥇': '#E9BE57', '🥈': '#BFC5D2', '🥉': '#CF8D5B', '🏆': '#E9BE57' };

  // conteúdo de cliente ou de digitação: o emoji ali é o que o cliente vai ver
  var FORA = 'script,style,textarea,input,select,title,svg,lx-i,[contenteditable],[data-emoji],' +
    '.proto-text,.tutorial-obs-view,.card-obs-text,.lyrics-section-content,.lyrics-full,.letra,.letra-ed';

  var chaves = Object.keys(MAPA).sort(function (a, b) { return b.length - a.length; });
  var RE = new RegExp('(' + chaves.join('|') + ')\\uFE0F?', 'g');
  var TEM = new RegExp('(?:' + chaves.join('|') + ')');

  var css = document.createElement('style');
  css.textContent =
    'lx-i{display:inline-block;position:relative;width:1.2em;height:1.2em;vertical-align:-.24em;line-height:0;font-style:normal;pointer-events:none;flex-shrink:0;overflow:hidden}' +
    'lx-i>svg{width:100%;height:100%;display:block;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;margin:0}' +
    'lx-i>lx-e{font-size:0;position:absolute;opacity:0}' +
    'lx-t{pointer-events:none}';
  (document.head || document.documentElement).appendChild(css);

  var prontos = {};
  function icone(emoji, original) {
    var m = prontos[emoji];
    if (!m) {
      m = document.createElement('lx-i');
      m.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + D[MAPA[emoji]] + '</svg><lx-e></lx-e>';
      if (CORES[emoji]) m.style.color = CORES[emoji];
      prontos[emoji] = m;
    }
    var n = m.cloneNode(true);
    n.lastChild.textContent = original;
    return n;
  }

  function trocar(no) {
    var t = no.nodeValue, pai = no.parentNode;
    if (!pai || !t || !TEM.test(t)) return;
    if (pai.nodeType === 1 && pai.closest(FORA)) return;
    var partes = document.createDocumentFragment(), ini = 0, m, texto = false;
    RE.lastIndex = 0;
    while ((m = RE.exec(t))) {
      if (m.index > ini) { var a = t.slice(ini, m.index); if (a.trim()) texto = true; partes.appendChild(document.createTextNode(a)); }
      partes.appendChild(icone(m[1], m[0]));
      ini = m.index + m[0].length;
    }
    if (ini < t.length) { var b = t.slice(ini); if (b.trim()) texto = true; partes.appendChild(document.createTextNode(b)); }
    // ícone + texto juntos num só elemento: em botão flex eles não se separam nem perdem o espaço
    if (texto) { var g = document.createElement('lx-t'); g.appendChild(partes); partes = g; }
    pai.replaceChild(partes, no);
  }

  function varrer(raiz) {
    if (raiz.nodeType === 3) return trocar(raiz);
    if (raiz.nodeType !== 1 || /^LX-/.test(raiz.tagName) || !TEM.test(raiz.textContent)) return;
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), lista = [], n;
    while ((n = w.nextNode())) if (TEM.test(n.nodeValue)) lista.push(n);
    lista.forEach(trocar);
  }

  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i];
      if (m.type === 'characterData') { trocar(m.target); continue; }
      for (var j = 0; j < m.addedNodes.length; j++) if (m.addedNodes[j].isConnected) varrer(m.addedNodes[j]);
    }
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  if (document.body) varrer(document.body);
})();
