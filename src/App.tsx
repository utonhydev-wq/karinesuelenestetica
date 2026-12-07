import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  Check,
  Copy,
  CreditCard,
  ExternalLink,
  MapPin,
  MessageSquare,
  Navigation,
  PenLine,
  ShoppingBag,
  Smartphone,
  UserCheck,
  Wind,
} from 'lucide-react';
import {
  GoogleMapsIcon,
  InstagramIcon,
  WhatsAppIcon,
} from './components/BrandIcons';
import { ClinicLogo } from './components/ClinicLogo';
import {
  CLINIC_FEATURES,
  CLINIC_INFO,
  GENERAL_WHATSAPP_URL,
  RECOMMENDED_PRODUCT,
  SERVICES,
  buildWhatsAppUrl,
  type ServiceCategory,
} from './data/clinic';

const FILTER_TABS: { id: ServiceCategory; label: string; count: number }[] = [
  { id: 'todos', label: 'Todos', count: SERVICES.length },
  {
    id: 'facial',
    label: 'Facial',
    count: SERVICES.filter((s) => s.category === 'facial').length,
  },
  {
    id: 'cuidados',
    label: 'Cuidados',
    count: SERVICES.filter((s) => s.category === 'cuidados').length,
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ServiceCategory>('todos');
  const [addressCopied, setAddressCopied] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const filteredServices =
    activeTab === 'todos'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeTab);

  // 2px reading progress bar accelerated on GPU via scaleX
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const bar = progressBarRef.current;
      if (!bar) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      bar.style.transform = `scale3d(${ratio}, 1, 1)`;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // IntersectionObserver staggered reveal with unobserve after reveal
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('.reveal-item:not(.is-revealed)')
    );

    if (elements.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeTab]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.addressFull);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2400);
    } catch {
      setAddressCopied(false);
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#FAF8F5] text-[#231E1B] selection:bg-[#8B5E47]/15 selection:text-[#231E1B]">
      {/* Top 2px scroll progress indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full bg-[#8B5E47] origin-left"
          style={{ transform: 'scale3d(0, 1, 1)' }}
        />
      </div>

      {/* Top Bar: clean 3-zone layout */}
      <header className="relative md:sticky md:top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E7E0D6] pt-[env(safe-area-inset-top)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#topo"
            className="flex items-center gap-2.5 sm:gap-3 min-h-[44px] min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E47] rounded-lg"
          >
            <ClinicLogo size="sm" />
            <span className="font-serif text-base sm:text-xl font-semibold tracking-tight text-[#231E1B] truncate">
              {CLINIC_INFO.name}
            </span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#615852]"
          >
            <a
              href="#tratamentos"
              className="py-2 whitespace-nowrap shrink-0 hover:text-[#231E1B] transition-colors"
            >
              Tratamentos
            </a>
            <a
              href="#estrutura"
              className="py-2 whitespace-nowrap shrink-0 hover:text-[#231E1B] transition-colors"
            >
              Estrutura
            </a>
            <a
              href="#localizacao"
              className="py-2 whitespace-nowrap shrink-0 hover:text-[#231E1B] transition-colors"
            >
              Localização
            </a>
          </nav>

          <a
            href={GENERAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#231E1B] text-[#FAF8F5] text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#3A312C] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E47]"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#5CE092]" />
            <span>Agendar</span>
          </a>
        </div>
      </header>

      <main id="topo" className="flex-1">
        {/* 1. Hero Section — Editorial Boutique Clinic */}
        <section className="border-b border-[#EBE4DA]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 flex flex-col items-center text-center">
            <div className="animate-hero-float mb-6">
              <ClinicLogo size="lg" />
            </div>

            <div className="space-y-1 mb-5">
              <p className="text-sm sm:text-base font-semibold tracking-tight text-[#231E1B]">
                {CLINIC_INFO.name}
              </p>
              <p className="text-xs sm:text-sm text-[#615852]">
                Cajueiro Seco · Jaboatão dos Guararapes - PE
              </p>
            </div>

            <h1
              className="font-serif font-medium text-[#231E1B] tracking-tight leading-[1.08] text-balance max-w-2xl"
              style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)' }}
            >
              Cuidado facial personalizado e realce natural da sua pele.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#615852] leading-relaxed max-w-xl">
              Protocolos faciais e cuidados estéticos sob medida, realizados com atendimento individual em espaço climatizado.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
              <a
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-xl bg-[#1B7A46] hover:bg-[#146137] text-white text-sm sm:text-base font-medium whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B7A46]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Agendar · {CLINIC_INFO.whatsappFormatted}</span>
              </a>

              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-white border border-[#EBE4DA] hover:border-[#8B5E47]/50 text-[#231E1B] text-sm sm:text-base font-medium whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E47]"
              >
                <InstagramIcon className="w-4 h-4 text-[#8B5E47] shrink-0" />
                <span>{CLINIC_INFO.handle}</span>
              </a>
            </div>

            {/* Quiet Boutique Summary Strip */}
            <dl className="mt-10 pt-7 border-t border-[#EBE4DA] w-full max-w-2xl grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#EBE4DA] text-center">
              <div className="py-3 sm:py-0 sm:px-4">
                <dt className="text-xs text-[#615852]">Endereço</dt>
                <dd className="mt-1 text-sm font-medium text-[#231E1B]">
                  R. do Futuro, 183 C
                </dd>
              </div>
              <div className="py-3 sm:py-0 sm:px-4">
                <dt className="text-xs text-[#615852]">Atendimento</dt>
                <dd className="mt-1 text-sm font-medium text-[#231E1B]">
                  Individual e climatizado
                </dd>
              </div>
              <div className="py-3 sm:py-0 sm:px-4">
                <dt className="text-xs text-[#615852]">Pagamento</dt>
                <dd className="mt-1 text-sm font-medium text-[#231E1B]">
                  Crédito, débito e NFC
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 2. Serviços e Tratamentos */}
        <section id="tratamentos" className="py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="reveal-item flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
              style={{ '--reveal-delay': '40ms' } as CSSProperties}
            >
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#8B5E47]">
                  Serviços e Tratamentos
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231E1B] tracking-tight mt-1.5 text-balance">
                  Protocolos personalizados para cada necessidade da pele
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#615852] leading-relaxed">
                  Selecione uma categoria abaixo ou toque diretamente no procedimento desejado para tirar dúvidas e agendar pelo WhatsApp.
                </p>
              </div>

              {/* Filter Tabs: single-row equal-width 3-column grid on mobile and desktop */}
              <div
                role="tablist"
                aria-label="Filtrar tratamentos por categoria"
                className="grid grid-cols-3 gap-1.5 p-1.5 bg-[#EFEAE2] rounded-xl w-full lg:w-[340px] shrink-0"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex flex-col items-center justify-center gap-0.5 w-full min-h-[54px] py-2.5 px-2 rounded-lg whitespace-nowrap transition-all duration-250 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E47] ${
                        isActive
                          ? 'bg-white text-[#231E1B] shadow-xs'
                          : 'text-[#615852] hover:text-[#231E1B]'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-semibold leading-none tabular-nums whitespace-nowrap ${
                          isActive ? 'text-[#8B5E47]' : 'text-[#7C726B]'
                        }`}
                      >
                        {tab.count}
                      </span>
                      <span className="text-xs sm:text-sm font-medium leading-tight whitespace-nowrap">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Services Grid */}
            <div
              key={activeTab}
              className="animate-tab-enter grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filteredServices.map((service, idx) => {
                const delayMs = Math.min(240, 40 + idx * 40);
                return (
                  <article
                    key={service.id}
                    className="reveal-item bg-white border border-[#EBE4DA] rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-250 hover:-translate-y-0.5 hover:border-[#CBBCAE]"
                    style={{ '--reveal-delay': `${delayMs}ms` } as CSSProperties}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#615852]">
                        <span className="tabular-nums text-[#8B5E47] font-semibold">
                          {service.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{service.categoryLabel}</span>
                      </div>

                      <h3 className="font-serif text-2xl font-semibold text-[#231E1B] mt-2 leading-snug">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm text-[#615852] leading-relaxed">
                        {service.summary}
                      </p>

                      <ul className="mt-5 pt-4 border-t border-[#EFEAE2] space-y-2">
                        {service.focusPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4A433E]"
                          >
                            <span
                              aria-hidden="true"
                              className="w-2.5 h-px bg-[#8B5E47]/70 shrink-0 mt-2.5"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-2">
                      <a
                        href={buildWhatsAppUrl(service.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#1B7A46] text-[#231E1B] hover:text-white border border-[#EBE4DA] hover:border-[#1B7A46] text-sm font-medium whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B7A46]"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>Agendar pelo WhatsApp</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Indicação de Cuidado Diário */}
            <aside
              aria-label={RECOMMENDED_PRODUCT.sectionLabel}
              className="reveal-item mt-10 bg-white border border-[#EBE4DA] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              style={{ '--reveal-delay': '120ms' } as CSSProperties}
            >
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#8B5E47]">
                  {RECOMMENDED_PRODUCT.sectionLabel}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231E1B] mt-1.5 leading-snug text-balance">
                  {RECOMMENDED_PRODUCT.name}
                </h3>
                <p className="mt-2.5 text-sm text-[#615852] leading-relaxed">
                  {RECOMMENDED_PRODUCT.description}
                </p>
                <p className="mt-4 pt-4 border-t border-[#EFEAE2] text-xs font-medium text-[#4A433E] tabular-nums">
                  {RECOMMENDED_PRODUCT.composition}
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={RECOMMENDED_PRODUCT.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 py-3 rounded-xl bg-[#231E1B] hover:bg-[#3A312C] text-[#FAF8F5] text-sm font-medium whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E47]"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D9C3B0] shrink-0" aria-hidden="true" />
                  <span>{RECOMMENDED_PRODUCT.ctaLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* 3. Estrutura e Atendimento */}
        <section
          id="estrutura"
          className="py-14 sm:py-20 bg-white border-y border-[#E7E0D6]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="reveal-item max-w-2xl mb-10"
              style={{ '--reveal-delay': '40ms' } as CSSProperties}
            >
              <p className="text-xs font-semibold tracking-wide text-[#8B5E47]">
                Estrutura e Atendimento
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231E1B] tracking-tight mt-1.5 text-balance">
                Ambiente organizado para um cuidado tranquilo e individual
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#615852] leading-relaxed">
                Cada detalhe do espaço foi planejado para oferecer conforto, higiene e praticidade desde o agendamento até a finalização do atendimento.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {CLINIC_FEATURES.map((feature, index) => {
                const icons = [Wind, UserCheck, MessageSquare, CreditCard];
                const IconComponent = icons[index];
                const delayMs = Math.min(240, 40 + index * 40);

                return (
                  <div
                    key={feature.title}
                    className="reveal-item bg-[#FAF8F5] border border-[#EBE4DA] rounded-2xl p-6 flex items-start gap-4 transition-all duration-200 hover:-translate-y-0.5"
                    style={{ '--reveal-delay': `${delayMs}ms` } as CSSProperties}
                  >
                    <div className="w-11 h-11 rounded-xl bg-white border border-[#EBE4DA] flex items-center justify-center shrink-0 text-[#8B5E47]">
                      {IconComponent && (
                        <IconComponent className="w-5 h-5" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#231E1B]">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#615852] leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Payment methods strip */}
            <div
              className="reveal-item mt-6 bg-[#FAF8F5] border border-[#EBE4DA] rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
              style={{ '--reveal-delay': '200ms' } as CSSProperties}
            >
              <div className="flex items-start sm:items-center gap-3 text-sm text-[#231E1B]">
                <Smartphone className="w-5 h-5 text-[#8B5E47] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <span className="font-medium leading-snug">
                  Pagamentos aceitos: crédito, débito e aproximação (NFC).
                </span>
              </div>
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#8B5E47] hover:text-[#714B37] whitespace-nowrap min-h-[44px] shrink-0"
              >
                <InstagramIcon className="w-4 h-4 shrink-0" />
                <span>Agendar via {CLINIC_INFO.handle}</span>
              </a>
            </div>
          </div>
        </section>

        {/* 4. Localização e Ações Rápidas */}
        <section id="localizacao" className="py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="reveal-item bg-white border border-[#EBE4DA] rounded-2xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              style={{ '--reveal-delay': '40ms' } as CSSProperties}
            >
              <div className="lg:col-span-6 flex flex-col items-start">
                <p className="text-xs font-semibold tracking-wide text-[#8B5E47]">
                  Localização e Ações Rápidas
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231E1B] tracking-tight mt-1.5 text-balance">
                  Como chegar à Karine Suelen Estética
                </h2>

                <div className="mt-5 flex items-start gap-3 text-[#231E1B]">
                  <MapPin
                    className="w-5 h-5 text-[#8B5E47] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-base">{CLINIC_INFO.addressShort}</p>
                    <p className="text-sm text-[#615852] mt-0.5">
                      {CLINIC_INFO.addressCity}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full">
                  <a
                    href={CLINIC_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#231E1B] hover:bg-[#3A312C] text-white text-sm font-medium whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Rotas no Google Maps</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F3EFE9] border border-[#EBE4DA] text-[#231E1B] text-sm font-medium whitespace-nowrap transition-all duration-200 active:scale-[0.98]"
                  >
                    {addressCopied ? (
                      <>
                        <Check className="w-4 h-4 text-[#1B7A46]" aria-hidden="true" />
                        <span>Endereço copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#615852]" aria-hidden="true" />
                        <span>Copiar endereço</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
                <a
                  href={GENERAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-4 min-h-[64px] rounded-xl bg-[#FAF8F5] border border-[#EBE4DA] hover:border-[#1B7A46] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#1B7A46] text-white flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#231E1B]">WhatsApp</p>
                      <p className="text-xs text-[#615852] tabular-nums whitespace-nowrap truncate">
                        {CLINIC_INFO.whatsappFormatted}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#615852] shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-4 min-h-[64px] rounded-xl bg-[#FAF8F5] border border-[#EBE4DA] hover:border-[#8B5E47] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-white border border-[#EBE4DA] text-[#8B5E47] flex items-center justify-center shrink-0">
                      <InstagramIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#231E1B]">Instagram</p>
                      <p className="text-xs text-[#615852] whitespace-nowrap truncate">
                        {CLINIC_INFO.handle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#615852] shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-4 min-h-[64px] rounded-xl bg-[#FAF8F5] border border-[#EBE4DA] hover:border-[#8B5E47] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-white border border-[#EBE4DA] flex items-center justify-center shrink-0">
                      <GoogleMapsIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#231E1B] whitespace-nowrap truncate">
                        Localização
                      </p>
                      <p className="text-xs text-[#615852] whitespace-nowrap truncate">
                        Ver no Google Maps
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#615852] shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={CLINIC_INFO.writeReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-4 min-h-[64px] rounded-xl bg-[#FAF8F5] border border-[#EBE4DA] hover:border-[#8B5E47] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-white border border-[#EBE4DA] text-[#8B5E47] flex items-center justify-center shrink-0">
                      <PenLine className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#231E1B] whitespace-nowrap truncate">
                        Avaliar no Google
                      </p>
                      <p className="text-xs text-[#615852] whitespace-nowrap truncate">
                        Deixar avaliação
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#615852] shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Symmetric Footer */}
      <footer className="border-t border-[#E7E0D6] bg-white pt-10 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <ClinicLogo size="sm" />
            <div>
              <p className="font-serif text-lg font-semibold text-[#231E1B]">
                {CLINIC_INFO.name}
              </p>
              <p className="text-xs text-[#615852]">
                {CLINIC_INFO.addressShort} · Jaboatão dos Guararapes - PE
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={CLINIC_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram oficial Karine Suelen Estética"
              className="w-11 h-11 rounded-xl border border-[#E7E0D6] bg-[#FAF8F5] hover:border-[#8B5E47] text-[#231E1B] flex items-center justify-center transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href={GENERAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Karine Suelen Estética"
              className="w-11 h-11 rounded-xl border border-[#E7E0D6] bg-[#FAF8F5] hover:border-[#1B7A46] text-[#1B7A46] flex items-center justify-center transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <a
              href={CLINIC_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Localização no Google Maps"
              className="w-11 h-11 rounded-xl border border-[#E7E0D6] bg-[#FAF8F5] hover:border-[#8B5E47] text-[#231E1B] flex items-center justify-center transition-colors"
            >
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Bottom-Right WhatsApp CTA with soft GPU pulse */}
      <a
        href={GENERAL_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar atendimento pelo WhatsApp"
        className="animate-soft-pulse fixed z-40 right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] w-14 h-14 rounded-full bg-[#1B7A46] hover:bg-[#146137] text-white shadow-md flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B7A46]"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
