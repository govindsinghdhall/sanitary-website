import Link from 'next/link';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { whatsappUrl, telUrl, mapsDirectionsUrl } from '@/lib/site-data';

export function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-3 border-t border-border bg-background/95 backdrop-blur-md lg:hidden">
      <a
        href={telUrl}
        className="flex flex-col items-center gap-1 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
      >
        <Phone className="h-5 w-5" />
        Call
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 border-x border-border py-2.5 text-xs font-medium text-[#1da851] transition-colors hover:bg-[#25D366]/5"
      >
        <MessageCircle className="h-5 w-5" />
        WhatsApp
      </a>
      <a
        href={mapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
      >
        <MapPin className="h-5 w-5" />
        Directions
      </a>
    </div>
  );
}
