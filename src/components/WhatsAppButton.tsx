import { useMatch } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { getEmpresaBySlug } from '@/data/empresas';

interface WhatsAppButtonProps {
  whatsapp: string;
  mensagem?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  label?: string;
}

export function WhatsAppButton({ whatsapp, mensagem, size = 'md', className = '', label }: WhatsAppButtonProps) {
  if (!whatsapp) return null;
  const url = `https://wa.me/${whatsapp}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ''}`;

  const sizeClasses = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-10 px-4 text-sm',
    lg: 'h-12 px-6 text-base font-semibold',
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors ${sizeClasses[size]} ${className}`}
    >
      <MessageCircle className="h-5 w-5" />
      {label || 'WhatsApp'}
    </a>
  );
}

export function WhatsAppFloating() {
  const empresaMatch = useMatch('/empresa/:slug');
  const perfilMatch = useMatch('/perfil/:slug');
  const toldosMatch = useMatch('/toldos-soares-curitiba');
  const laercioMatch = useMatch('/pai-laercio-curitiba');
  const slug = empresaMatch?.params.slug ?? perfilMatch?.params.slug ??
    (toldosMatch ? 'toldos-soares-curitiba' : laercioMatch ? 'pai-laercio-centro-sagrado-coracao-jesus-curitiba' : undefined);
  const isProfile = Boolean(empresaMatch || perfilMatch || toldosMatch || laercioMatch);
  const empresa = slug ? getEmpresaBySlug(slug) : undefined;
  const number = empresa?.whatsapp?.replace(/\D/g, '');

  // Nunca mande o visitante de uma ficha para o número geral por falta de contato.
  if (isProfile && (!empresa || !number || !/^55\d{10,11}$/.test(number))) return null;

  const message = empresa?.slug === 'engeum-engenharia'
    ? 'Olá! Vi o perfil da Engeum Engenharia no Serviços no Bairro e gostaria de conversar sobre meu projeto.'
    : empresa ? `Olá! Vi o anúncio de ${empresa.nome} no Serviços no Bairro e gostaria de mais informações.` : '';
  const href = empresa
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : 'https://wa.me/5541985171966?text=Olá! Preciso de atendimento urgente. [via botão flutuante - servicosnobairro.com.br]';

  return (
    <a
      href={href}
      data-whatsapp-floating
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg hover:bg-accent/90 transition-all hover:scale-110"
      aria-label={empresa ? `Falar com ${empresa.nome} pelo WhatsApp` : "Contato via WhatsApp"}
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
