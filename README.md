# 🖨️ Vite React ESC/POS Thermal Printer

A React + TypeScript + Vite project to print ESC/POS thermal receipts via **Web Bluetooth** or **WebUSB** directly from the browser — no drivers, no backend needed.

[![GitHub Repo](https://img.shields.io/badge/Repository-181717?style=for-the-badge&logo=github&logoColor=FFFFFF&labelColor=black)](https://github.com/dillahCodes/vite-react-esc-pos-thermal-printer)
[![Live Demo](https://img.shields.io/badge/Live_Demo-00C7B7?style=for-the-badge&logo=vercel&logoColor=FFFFFF&labelColor=black)](https://react-esc-pos.vercel.app/)

---

## 🏷️ Tech Stack

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=61DAFB&labelColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=FFFFFF&labelColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=FFFFFF&labelColor=black)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=FFFFFF&labelColor=black)
![Web Bluetooth](https://img.shields.io/badge/Web_Bluetooth-0082FC?style=for-the-badge&logo=bluetooth&logoColor=FFFFFF&labelColor=black)
![WebUSB](https://img.shields.io/badge/WebUSB-F7DF1E?style=for-the-badge&logo=usb&logoColor=000000&labelColor=black)
![ESC/POS](https://img.shields.io/badge/ESC%2FPOS-FF6B35?style=for-the-badge&logo=receipt&logoColor=FFFFFF&labelColor=black)

---

## 📋 Requirements

- **Node.js** v18+ and **npm** v9+
- A **Chromium-based browser** (Chrome, Edge, Chrome for Android)
  - Web Bluetooth & WebUSB are **not** supported on Firefox or Safari
- For Bluetooth: a thermal printer with BLE GATT support
- For USB: a thermal printer connected via USB

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/dillahCodes/vite-react-esc-pos-thermal-printer.git
cd vite-react-esc-pos-thermal-printer
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

Open your browser at `http://localhost:5173`.

---

## 🔵 Bluetooth Printer Configuration

The hook for Bluetooth is located at `src/hooks/use-connect-bluetooth.ts`.

### Step 1 — Find Your Printer's Service & Characteristic ID

1. Install the **nRF Connect** app on your mobile phone (iOS / Android).
2. Scan for BLE devices and find your thermal printer.
3. Open the device and look for a **Service** whose characteristics have the following properties: `indicate`, `notify`, `read`, and `write without response`.
4. Copy the **Service UUID** and the **Characteristic UUID** with write capability.

### Step 2 — Update the Constants

Open `src/hooks/use-connect-bluetooth.ts` and update the following constants at the top of the file:

```ts
// Replace with your printer's Service UUID
const SERVICE_ID = "e7810a71-73ae-499d-8c15-faa9aef0c3f2";

// Replace with your printer's Characteristic UUID
const CHARACTERISTIC_ID = "bef8d6c9-9c21-4c9e-b632-bd58c1009f9f";

// Adjust chunk size if data is lost during printing (default: 200 bytes)
const CHUNK_SIZE = 200;
```

### Usage

```tsx
import { useConnectBluetooth } from "@/hooks/use-connect-bluetooth";

function PrinterButton() {
  const { connect, print, disconnect, status, isConnected, errorMessage } = useConnectBluetooth();

  return (
    <div>
      <p>Status: {status}</p>
      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
      <button onClick={connect} disabled={isConnected}>
        Connect
      </button>
      <button onClick={print} disabled={!isConnected}>
        Print
      </button>
      <button onClick={disconnect} disabled={!isConnected}>
        Disconnect
      </button>
    </div>
  );
}
```

### Hook Return Values

| Property       | Type                                               | Description                              |
| -------------- | -------------------------------------------------- | ---------------------------------------- |
| `device`       | `BluetoothDevice \| null`                          | The connected Bluetooth device           |
| `status`       | `"idle" \| "connecting" \| "connected" \| "error"` | Current connection status                |
| `isConnected`  | `boolean`                                          | `true` when status is `"connected"`      |
| `errorMessage` | `string \| null`                                   | Error description if status is `"error"` |
| `connect()`    | `() => Promise<void>`                              | Opens device picker and connects         |
| `print()`      | `() => Promise<void>`                              | Sends invoice + QR image to printer      |
| `disconnect()` | `() => Promise<void>`                              | Disconnects and forgets the device       |

> **Auto-reconnect:** Once connected, the app saves `bt_autoconnect = "true"` in `localStorage`. On next page load, it will automatically reconnect to the last device.

---

## 🔌 USB Printer Configuration

The hook for USB is located at `src/hooks/use-connect-usb.ts`.

### Step 1 — Find Your Printer's Vendor ID

Run the following command in your terminal while your USB printer is plugged in:

```bash
lsusb
```

Example output:

```
Bus 001 Device 003: ID 6868:0200 Printer Vendor Model
```

The **Vendor ID** is the first 4 hex digits before the colon (e.g., `6868`).

### Step 2 — Update the Constant

Open `src/hooks/use-connect-usb.ts` and update the `VENDOR_ID`:

```ts
// Replace 0x6868 with your printer's Vendor ID (hexadecimal)
const VENDOR_ID = 0x6868;
```

### Usage

```tsx
import { useConnectUsb } from "@/hooks/use-connect-usb";

function PrinterButton() {
  const { connect, print, disconnect, status, isConnected, errorMessage } = useConnectUsb();

  return (
    <div>
      <p>Status: {status}</p>
      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
      <button onClick={connect} disabled={isConnected}>
        Connect
      </button>
      <button onClick={print} disabled={!isConnected}>
        Print
      </button>
      <button onClick={disconnect} disabled={!isConnected}>
        Disconnect
      </button>
    </div>
  );
}
```

### Hook Return Values

| Property       | Type                                               | Description                              |
| -------------- | -------------------------------------------------- | ---------------------------------------- |
| `device`       | `USBDevice \| null`                                | The connected USB device                 |
| `status`       | `"idle" \| "connecting" \| "connected" \| "error"` | Current connection status                |
| `isConnected`  | `boolean`                                          | `true` when status is `"connected"`      |
| `errorMessage` | `string \| null`                                   | Error description if status is `"error"` |
| `connect()`    | `() => Promise<void>`                              | Opens device picker and connects         |
| `print()`      | `() => Promise<void>`                              | Sends invoice + QR image to printer      |
| `disconnect()` | `() => Promise<void>`                              | Disconnects and forgets the device       |

> **Auto-reconnect:** Once connected, the app saves `usb_autoconnect = "true"` in `localStorage`. On next page load, it will automatically reconnect to the same USB device.

---

## 📁 Project Structure

```
src/
├── components/       # UI components
├── context/          # React context providers
├── helper/
│   ├── esc-pos-styling.ts      # ESC/POS formatting commands
│   ├── generate-invoice.ts     # Invoice bytes builder
│   └── image-to-esc-pos.ts     # Image → ESC/POS raster conversion
├── hooks/
│   ├── use-connect-bluetooth.ts  # Web Bluetooth hook
│   └── use-connect-usb.ts        # WebUSB hook
├── lib/
├── types/
├── App.tsx
└── main.tsx
```

---

## 🛠️ Available Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start development server     |
| `npm run build`   | Build for production         |
| `npm run preview` | Preview the production build |
| `npm run lint`    | Run ESLint                   |

---

## ⚠️ Browser Compatibility

| Feature       | Chrome | Edge | Firefox | Safari |
| ------------- | ------ | ---- | ------- | ------ |
| Web Bluetooth | ✅     | ✅   | ❌      | ❌     |
| WebUSB        | ✅     | ✅   | ❌      | ❌     |

> Both APIs require a **secure context** (`https://` or `localhost`). Web Bluetooth on desktop requires enabling the `#enable-web-bluetooth` flag in some Chrome versions.

---

## 📄 License

MIT
