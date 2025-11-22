// Cria o worker
const worker = new Worker("./worker.js");

// Exemplo: cria um buffer com 1000000 bytes
const buffer = new ArrayBuffer(1_000_000);
const view = new Uint8Array(buffer);

// Preenche com valores só para testar
for (let i = 0; i < view.length; i++) {
  view[i] = i % 256;
}

// Envia o buffer para o worker usando transferência (zero-copy)
worker.postMessage(buffer, [buffer]);

// Depois dessa linha, buffer está "indisponível" na main thread
// porque sua propriedade foi transferida.

// Recebe o buffer de volta do worker
worker.onmessage = (event) => {
  const processedBuffer = event.data;
  const resultView = new Uint8Array(processedBuffer);

  console.log("Buffer retornado!", resultView.slice(0, 20));
};
