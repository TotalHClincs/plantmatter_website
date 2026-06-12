import { AnimatedText } from '@/components/ui/AnimatedText'

export function Manifesto() {
  return (
    <section
      id="manifesto"
      className="relative py-32 md:py-48 lg:py-64 overflow-hidden"
      aria-labelledby="manifesto-heading"
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/researchers-in-apron-carry-wooden-boxes-and-collec-2025-12-17-10-50-24-utc.mov"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 bg-forest-950/85" />

      <div className="relative max-w-4xl mx-auto px-6 md:px-10 text-center">
        <p className="text-forest-400 text-xs uppercase tracking-[0.3em] font-medium mb-8">
          Our Story
        </p>

        <AnimatedText
          tag="h2"
          variant="words"
          stagger={0.06}
          duration={0.9}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-cream leading-[1.1] tracking-tight"
          id="manifesto-heading"
        >
          A culture, not a clinic.
        </AnimatedText>

        <AnimatedText
          tag="p"
          variant="words"
          stagger={0.04}
          delay={0.3}
          className="mt-10 md:mt-14 font-body text-base md:text-lg text-mist/90 leading-relaxed max-w-2xl mx-auto"
        >
          Plant Matter exists for the people who believe medicine can feel like ritual. Grown with patience, chosen by hand, shared with care.
        </AnimatedText>
      </div>
    </section>
  )
}
