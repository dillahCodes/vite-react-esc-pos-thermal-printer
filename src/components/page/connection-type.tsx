import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ConnectionTypeEnum, useConnectionType, type ConnectionType } from "@/context/connection-type.context";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";

const CONNECTION_TYPES = [
  { value: ConnectionTypeEnum.BLUETOOTH, label: ConnectionTypeEnum.BLUETOOTH.toLocaleLowerCase() },
  { value: ConnectionTypeEnum.USB, label: ConnectionTypeEnum.USB.toLocaleLowerCase() },
];

export function ConnectionType() {
  const { state, dispatch } = useConnectionType();

  return (
    <Card className="max-w-md w-full">
      <CardHeader>
        <CardTitle>Tipe Koneksi</CardTitle>
        <CardDescription>Pilih tipe koneksi</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col my-4 gap-4">
        <RadioGroup
          defaultValue={state.connection_type}
          onValueChange={(value: ConnectionType) => dispatch({ type: "SET_CONNECTION_TYPE", payload: value })}
          className="flex gap-4 items-center"
        >
          {CONNECTION_TYPES.map((type) => (
            <div key={type.value} className="flex items-center gap-3 cursor-pointer">
              <RadioGroupItem value={type.value} id={type.value} />
              <Label htmlFor={type.value} className="cursor-pointer">
                {type.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
    </Card>
  );
}
