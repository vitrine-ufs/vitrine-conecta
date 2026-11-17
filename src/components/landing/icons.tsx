import {
  Box,
  Search,
  LayoutTemplate,
  MessageSquare,
  UserPlus,
  Heart,
  Palette,
  Rocket,
  ShieldCheck,
  Users,
  BarChart3,
} from "lucide-react";

export function FeatureIcon({ id }: { id: string }) {
  switch (id) {
    case "catalogo":
      return <Search className="w-5 h-5 text-primary" />;
    case "pagina-projeto":
      return <LayoutTemplate className="w-5 h-5 text-primary" />;
    case "contato-direto":
      return <MessageSquare className="w-5 h-5 text-primary" />;
    case "pedido-vaga":
      return <UserPlus className="w-5 h-5 text-primary" />;
    case "engajamento":
      return <Heart className="w-5 h-5 text-primary" />;
    case "identidade-propria":
      return <Palette className="w-5 h-5 text-primary" />;
    default:
      return <Box className="w-5 h-5 text-primary" />;
  }
}

export function DifferentialIcon({ number }: { number: string }) {
  switch (number) {
    case "01":
      return <Rocket className="w-4 h-4 text-primary-mint" />;
    case "02":
      return <ShieldCheck className="w-4 h-4 text-primary-mint" />;
    case "03":
      return <Users className="w-4 h-4 text-primary-mint" />;
    case "04":
      return <BarChart3 className="w-4 h-4 text-primary-mint" />;
    default:
      return <Rocket className="w-4 h-4 text-primary-mint" />;
  }
}
