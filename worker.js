onmessage = (event) => {
  const { buffer, width, height } = event.data;

  // Reinterpretar o buffer recebido como pixels RGBA
  const pixels = new Uint8ClampedArray(buffer);

  // Exemplo real: inverter cores (mock de filtro)
  for (let i = 0; i < pixels.length; i += 4) {
    pixels[i]     = 255 - pixels[i];     // R
    pixels[i + 1] = 255 - pixels[i + 1]; // G
    pixels[i + 2] = 255 - pixels[i + 2]; // B
    // alpha (i+3) fica igual
  }

  // Envia de volta por transferência (zero-copy)
  postMessage(
    {
      buffer: pixels.buffer,
      width,
      height
    },
    [pixels.buffer] // TRANSFERIR É ESSENCIAL
  );
};
