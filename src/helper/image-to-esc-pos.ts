// escpos-image-monochrome.ts

/**
 * Mengubah Image URL menjadi Uint8Array ESC/POS (GS v 0)
 * Menggunakan Floyd-Steinberg Dithering + Gamma Correction untuk gradasi halus.
 * * @param imageUrl URL dari gambar (png/jpg)
 * @param maxWidth Maksimal lebar gambar dalam pixel (Default: 384)
 * @param gamma Nilai Gamma. Semakin kecil (< 1), abu-abu gelap akan semakin direnggangkan/diterangkan. (Sweet spot thermal: 0.5 - 0.8)
 * @returns Promise yang mengembalikan array bytes ESC/POS
 */
export async function convertImageToEscPosSharp(
  imageUrl: string,
  maxWidth: number = 384,
  gamma: number = 0.6 // Default 0.6 sangat ideal untuk printer thermal
): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageUrl;

    img.onload = () => {
      let width = img.width;
      let height = img.height;

      // 1. Skala gambar
      if (width > maxWidth) {
        const ratio = maxWidth / width;
        width = maxWidth;
        height = Math.round(height * ratio);
      }

      width = Math.ceil(width / 8) * 8;

      // 2. Gambar ke Canvas
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        reject(new Error("Canvas 2D context tidak didukung di browser ini."));
        return;
      }

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      // 3. Ambil data Pixel (RGBA)
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      const widthBytes = width / 8;

      // 4. Hitung Luminance dengan GAMMA CORRECTION
      const luminanceData = new Float32Array(width * height);
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        if (a < 128) {
          luminanceData[i / 4] = 255;
        } else {
          // Normalisasi luminance mentah (0 - 255)
          const luma = r * 0.299 + g * 0.587 + b * 0.114;

          // Terapkan Rumus Gamma Correction
          // Nilai luma dinormalisasi ke 0-1, dipangkatkan gamma, lalu dikembalikan ke 0-255
          luminanceData[i / 4] = 255 * Math.pow(luma / 255, gamma);
        }
      }

      // 5. Algoritma FLOYD-STEINBERG DITHERING
      // Mengirim 100% sisa gradasi ke pixel sekitar agar bayangan gelap tidak memblok
      const blackOrWhiteData = new Uint8Array(width * height);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const index = y * width + x;
          const oldLuminance = luminanceData[index];
          const isBlack = oldLuminance < 128;
          const newLuminance = isBlack ? 0 : 255;

          blackOrWhiteData[index] = isBlack ? 1 : 0;

          const error = oldLuminance - newLuminance;

          // Distribusikan error (7/16, 3/16, 5/16, 1/16)
          if (x + 1 < width) luminanceData[index + 1] += error * 0.4375;
          if (y + 1 < height) {
            if (x - 1 >= 0) luminanceData[index + width - 1] += error * 0.1875;
            luminanceData[index + width] += error * 0.3125;
            if (x + 1 < width) luminanceData[index + width + 1] += error * 0.0625;
          }
        }
      }

      // 6. Header Command ESC/POS "GS v 0"
      const header = new Uint8Array([
        0x1d,
        0x76,
        0x30,
        0x00,
        widthBytes & 0xff,
        (widthBytes >> 8) & 0xff,
        height & 0xff,
        (height >> 8) & 0xff,
      ]);

      // 7. Kemas Bits ke dalam Bytes
      const imageBytes = new Uint8Array(widthBytes * height);
      let byteIndex = 0;

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < widthBytes; x++) {
          let currentByte = 0;
          for (let bit = 0; bit < 8; bit++) {
            const px = x * 8 + bit;
            if (px < width) {
              const pixelIndex = y * width + px;
              if (blackOrWhiteData[pixelIndex] === 1) {
                currentByte |= 1 << (7 - bit);
              }
            }
          }
          imageBytes[byteIndex++] = currentByte;
        }
      }

      // 8. Gabungkan Array
      const finalCommand = new Uint8Array(header.length + imageBytes.length);
      finalCommand.set(header, 0);
      finalCommand.set(imageBytes, header.length);

      resolve(finalCommand);
    };

    img.onerror = () => {
      reject(new Error(`Gagal memuat gambar dari URL: ${imageUrl}`));
    };
  });
}
