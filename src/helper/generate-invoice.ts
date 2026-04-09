import { EscPosStyling as S } from "@/helper/esc-pos-styling";
import concatBytes from "./concat-byte";

export function generateInvoice(): Uint8Array {
  const parts: Uint8Array[] = [];

  // HEADER
  parts.push(S.align.center);
  parts.push(S.bold.on);
  parts.push(S.size.double);
  parts.push(S.text("TOKO MAJU JAYA\n"));
  parts.push(S.size.normal);
  parts.push(S.bold.off);

  parts.push(S.text("Jl. Raya No. 123\n"));
  parts.push(S.text("Telp: 0812-3456-7890\n\n"));

  parts.push(S.align.left);
  parts.push(S.line());

  // INFO
  parts.push(S.text(`No: INV-${Date.now()}\n`));
  parts.push(S.text(`Kasir: Admin\n`));
  parts.push(S.text(`Tanggal: ${new Date().toLocaleString("id-ID")}\n`));

  parts.push(S.line());

  // ITEMS
  parts.push(S.itemLine("Nasi Goreng Spesial", 2, 40000));
  parts.push(S.itemLine("Mie Ayam Bakso", 1, 25000));
  parts.push(S.itemLine("Es Teh Manis", 3, 15000));
  parts.push(S.itemLine("Jus Alpukat", 1, 18000));

  parts.push(S.line());

  const subtotal = 40000 + 25000 + 15000 + 18000;
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  parts.push(S.itemLine("Subtotal", null, subtotal));
  parts.push(S.itemLine("Pajak (10%)", null, tax));

  parts.push(S.bold.on);
  parts.push(S.itemLine("TOTAL", null, total));
  parts.push(S.bold.off);

  parts.push(S.line());

  // FOOTER
  parts.push(S.align.center);
  parts.push(S.text("\nTerima kasih :)\n"));
  parts.push(S.text("Barang yang sudah dibeli\n"));
  parts.push(S.text("tidak dapat dikembalikan\n\n\n"));

  parts.push(S.align.left);

  return concatBytes(...parts);
}
