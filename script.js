const video = document.getElementById("video");
const outputCanvas = document.getElementById("output");
const worker = new Worker("./worker.js", { type: "module" });

const ctx = outputCanvas.getContext("2d");

// Criar um canvas escondido para capturar frames
const tempCanvas = document.createElement("canvas");
const tempCtx = tempCanvas.getContext("2d");

video.addEventListener("play", () => {
  outputCanvas.width = tempCanvas.width = video.videoWidth;
  outputCanvas.height = tempCanvas.height = video.videoHeight;

  processLoop();
});

function processLoop() {
  if (video.paused || video.ended) return;

  // Desenha o frame atual do vídeo no canvas temporário
  tempCtx.drawImage(video, 0, 0, tempCanvas.width, tempCanvas.height);

  // Captura os pixels
  const frame = tempCtx.getImageData(
    0,
    0,
    tempCanvas.width,
    tempCanvas.height
  );

  // O buffer bruto dos pixels
  const buffer = frame.data.buffer;

  // Envia o buffer para o worker usando transferência (zero-copy)
  worker.postMessage(
    {
      width: frame.width,
      height: frame.height,
      buffer: buffer,
    },
    [buffer] // TRANSFERIDO!
  );

  // Depois dessa linha, frame.data.buffer NÃO está mais disponível aqui.

  // Aguarda o worker devolver o novo frame
  requestAnimationFrame(processLoop);
}

worker.onmessage = (event) => {
  const { buffer, width, height } = event.data;

  // Re-criar o Uint8ClampedArray a partir do buffer transferido
  const processed = new Uint8ClampedArray(buffer);

  // Coloca os pixels de volta num ImageData
  const imgData = new ImageData(processed, width, height);

  // Desenha o frame processado
  ctx.putImageData(imgData, 0, 0);
};
