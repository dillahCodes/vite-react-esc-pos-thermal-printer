import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info } from "lucide-react";

export function NoteSection() {
  return (
    <Card className="max-w-md w-full border-dashed">
      <CardHeader className="flex flex-row items-center gap-2 space-y-0">
        <Info className="w-5 h-5 text-muted-foreground" />
        <CardTitle className="text-base">Note</CardTitle>
      </CardHeader>

      <CardContent className="text-sm text-muted-foreground space-y-2">
        <p>Sebelum menggunakan fitur ini, pastikan kamu sudah membaca panduan penggunaan pada halaman README.</p>

        <a
          href="https://github.com/dillahCodes/vite-react-esc-pos-thermal-printer#readme"
          className="text-primary underline underline-offset-4 hover:opacity-80 transition"
          target="_blank"
        >
          Lihat Panduan Penggunaan →
        </a>
      </CardContent>
    </Card>
  );
}
