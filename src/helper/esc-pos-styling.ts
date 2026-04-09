export const EscPosStyling = {
  align: {
    left: new Uint8Array([0x1b, 0x61, 0x00]),
    center: new Uint8Array([0x1b, 0x61, 0x01]),
    right: new Uint8Array([0x1b, 0x61, 0x02]),
  },

  bold: {
    on: new Uint8Array([0x1b, 0x45, 0x01]),
    off: new Uint8Array([0x1b, 0x45, 0x00]),
  },

  size: {
    normal: new Uint8Array([0x1d, 0x21, 0x00]),
    double: new Uint8Array([0x1d, 0x21, 0x11]),
  },

  line(width: number = 32): Uint8Array {
    return new TextEncoder().encode("-".repeat(width) + "\n");
  },

  text(value: string): Uint8Array {
    return new TextEncoder().encode(value);
  },

  formatRupiah(amount: number): string {
    return "Rp " + amount.toLocaleString("id-ID");
  },

  itemLine(name: string, qty: number | null, price: number, width = 32): Uint8Array {
    const left = qty ? `${name} (${qty})` : name;
    const right = this.formatRupiah(price);

    const space = width - left.length - right.length;

    const line = left + " ".repeat(Math.max(space, 1)) + right + "\n";

    return this.text(line);
  },
};
