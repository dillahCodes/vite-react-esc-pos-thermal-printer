import { Card, CardHeader } from "@/components/ui/card";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";

export function FooterSection() {
  return (
    <Card className="max-w-md w-full">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>create with ❤️ by dillah.codes</span>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/dillahCodes"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://www.tiktok.com/@dillah.codes"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition"
            >
              <SiTiktok size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/abdillahjuniansyah"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition"
            >
              <FaLinkedin size={18} />
            </a>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
}
