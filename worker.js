onmessage = (event) => {
  const buffer = event.data; // já é um ArrayBuffer
  const view = new Uint8Array(buffer);

  // Mock de processamento pesado:
  // Aumenta cada byte em 1, só pra simular trabalho
  for (let i = 0; i < view.length; i++) {
    view[i] = (view[i] + 1) % 256;
  }

  // Envia o buffer de volta, novamente por transferência
  postMessage(buffer, [buffer]);
};
