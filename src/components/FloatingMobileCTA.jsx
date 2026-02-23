import { trackWhatsAppClick } from '../utils/analytics';

export default function FloatingMobileCTA() {
  return (
    <a
      href="https://wa.me/221776899405"
      onClick={() => trackWhatsAppClick('floating_mobile_cta')}
      className="btn-primary cta-pop fixed inset-x-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-sm rounded-full px-5 py-3.5 text-center text-sm font-semibold md:hidden"
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
    >
      Commander maintenant
    </a>
  );
}
