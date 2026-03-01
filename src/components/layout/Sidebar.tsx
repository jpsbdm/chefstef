import Link from "next/link";
import { logout } from "@/server/actions/auth";
import {
  LayoutDashboard,
  FileText,
  Users,
  Calendar,
  Truck,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Home", icon: LayoutDashboard },
  { href: "/pedidos", label: "Pedidos", icon: FileText },
  { href: "/clientes", label: "Clientes", icon: Users },
  { href: "/semanas", label: "Semanas", icon: Calendar },
  { href: "/delivery", label: "Delivery", icon: Truck },
  { href: "/relatorios", label: "Relatórios", icon: BarChart3 },
  { href: "/configuracoes", label: "Configurações", icon: Settings },
];

export function Sidebar() {
  return (
    <nav className="flex flex-col gap-1 p-4">
      {links.map(({ href, label, icon: Icon }) => (
        <Button key={href} variant="ghost" className="w-full justify-start gap-2" asChild>
          <Link href={href}>
            <Icon className="size-4" />
            {label}
          </Link>
        </Button>
      ))}
      <form action={logout} className="mt-auto pt-4">
        <Button type="submit" variant="ghost" className="w-full justify-start gap-2 text-muted-foreground">
          <LogOut className="size-4" />
          Sair
        </Button>
      </form>
    </nav>
  );
}
