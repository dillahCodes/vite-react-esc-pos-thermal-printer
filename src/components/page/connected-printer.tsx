import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ConnectionTypeEnum, useConnectionType } from "@/context/connection-type.context";
import { useConnectBluetooth } from "@/hooks/use-connect-bluetooth";
import { useConnectUsb } from "@/hooks/use-connect-usb";
import { LoaderCircle, Printer } from "lucide-react";
import { Activity } from "react";
import { FaBluetoothB, FaUsb } from "react-icons/fa";
import { TbPlugConnected, TbPlugConnectedX, TbPrinter, TbPrinterOff } from "react-icons/tb";
import { Button } from "../ui/button";

export function ConnectedPrinter() {
  const { state } = useConnectionType();
  const {
    device: usbDevice,
    isConnected: isUsbConnected,
    connect: connectUsb,
    print: printUsb,
    disconnect: disconnectUsb,
    status: usbStatus,
  } = useConnectUsb();

  const {
    device: bluetoothDevice,
    isConnected: isBluetoothConnected,
    connect: connectBluetooth,
    print: printBluetooth,
    disconnect: disconnectBluetooth,
    status: bluetoothStatus,
  } = useConnectBluetooth();

  const isDeviceConected = state.connection_type === ConnectionTypeEnum.USB ? isUsbConnected : isBluetoothConnected;
  const handleConnect = state.connection_type === ConnectionTypeEnum.USB ? connectUsb : connectBluetooth;
  const handlePrint = state.connection_type === ConnectionTypeEnum.USB ? printUsb : printBluetooth;
  const handleDisconnect = state.connection_type === ConnectionTypeEnum.USB ? disconnectUsb : disconnectBluetooth;
  const isConnecting =
    state.connection_type === ConnectionTypeEnum.USB ? usbStatus === "connecting" : bluetoothStatus === "connecting";

  const handlePrintClick = async () => {
    await handlePrint();
  };

  return (
    <Card className="max-w-md w-full">
      <CardHeader>
        <CardTitle>Printer Terhubung</CardTitle>
        <CardDescription>Pilih printer yang terhubung</CardDescription>
        <CardAction>
          <Button
            disabled={!isDeviceConected}
            size="sm"
            className="ml-auto"
            onClick={handlePrintClick}
          >
            <Printer className="mr-1 size-4" />
            Print
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col my-4 gap-4">
        <div className="flex gap-4 items-center border p-2 rounded-md">
          <div className="bg-slate-100 p-2 rounded-md aspect-square h-14 w-fit flex items-center justify-center">
            <Activity mode={!isDeviceConected ? "visible" : "hidden"}>
              <TbPrinterOff className="text-slate-500 size-6" />
            </Activity>

            <Activity mode={isDeviceConected ? "visible" : "hidden"}>
              <TbPrinter className="text-slate-500 size-6" />
            </Activity>
          </div>

          <div className="flex flex-col gap-0.5">
            <p className="font-medium text-muted-foreground text-sm">
              {isDeviceConected ? "Terhubung" : "Tidak Terhubung"}
            </p>
            <p className="text-xs text-muted-foreground flex items-center gap-2">
              <Activity mode={state.connection_type === ConnectionTypeEnum.BLUETOOTH ? "visible" : "hidden"}>
                <FaBluetoothB className="size-3.5" />
                <span>{isDeviceConected ? bluetoothDevice?.name : "---"}</span>
              </Activity>
              <Activity mode={state.connection_type === ConnectionTypeEnum.USB ? "visible" : "hidden"}>
                <FaUsb className="size-3.5" />
                <span>{isDeviceConected ? usbDevice?.productName : "---"}</span>
              </Activity>
            </p>
          </div>

          <Activity mode={!isDeviceConected ? "visible" : "hidden"}>
            <Button disabled={isConnecting} size="sm" className="ml-auto" onClick={() => handleConnect()}>
              {isConnecting ? <LoaderCircle className="animate-spin size-4" /> : <TbPlugConnected className="size-4" />}
            </Button>
          </Activity>

          <Activity mode={isDeviceConected ? "visible" : "hidden"}>
            <Button variant="destructive" size="sm" className="ml-auto" onClick={() => handleDisconnect()}>
              <TbPlugConnectedX className="size-4" />
              Putuskan
            </Button>
          </Activity>
        </div>
      </CardContent>
    </Card>
  );
}
