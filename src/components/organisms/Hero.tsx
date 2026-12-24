import { ArrowRight } from "lucide-react";
import { Button, Container, Decor, Eyebrow, Heading, Text } from "@/components/atoms";
import { Reveal } from "@/components/atoms";
import { BrowserFrame, CanvasMock, Floater, ReviewPanel, TrustItem } from "@/components/molecules";
import { cn } from "@/lib/cn";
import type { HeroContent } from "@/types/content";

function Markup({ text, allAmber }: { text: string; allAmber?: boolean }) {
  const parts = text.split(/(\{[^}]+\})/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        const hit = part.startsWith("{") && part.endsWith("}");
        const content = hit ? part.slice(1, -1) : part;
        return hit || allAmber ? (
          <span key={i} className="text-amber [text-shadow:0_0_60px_rgb(255_180_84/0.35)]">
            {content}
          </span>
        ) : (
          <span key={i}>{content}</span>
        );
      })}
    </>
  );
}

export function Hero({
  badge,
  badgeTag,
  floaters,
  eyebrow,
  titleLines,
  description,
  actions,
  trust,
  mockup,
}: HeroContent) {
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        mockup ? "pt-12 pb-14 md:pb-16" : "pt-10 pb-20 md:pt-14 md:pb-24",
      )}
    >
      {!mockup && floaters?.map((f) => <Floater key={f.label} {...f} />)}
      {mockup ? (
        <>
          <Decor kind="dots" className="top-24 right-[3%] hidden lg:block" />
          <Decor kind="ring" className="top-[46%] left-[44%] hidden size-16 lg:block" />
          <Decor kind="disc" className="bottom-16 left-[6%] hidden size-5 lg:block" />
        </>
      ) : (
        <>
          <Decor kind="ring" className="top-[112px] left-[4.5%] hidden size-14 lg:block" />
          <Decor kind="disc" className="top-[124px] right-[5%] hidden size-[18px] lg:block" />
        </>
      )}
      {mockup ? (
        <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-10">
          <div className="space-y-6 text-left">
            {badge && (
              <Reveal immediate y={12}>
                <span className="border-line-strong bg-surface-2/80 text-ink text-body-sm inline-flex items-center gap-3 rounded-full border py-1.5 pr-4 pl-1.5">
                  {badgeTag && (
                    <span className="bg-amber text-amber-ink rounded-full px-2.5 py-0.5 text-[11px] font-bold">
                      {badgeTag}
                    </span>
                  )}
                  {badge}
                  <ArrowRight aria-hidden className="size-3.5" />
                </span>
              </Reveal>
            )}
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <Reveal immediate delay={0.1}>
              <Heading as="h1" size="display" className="max-w-none text-balance">
                {titleLines.map((line, i) => (
                  <span key={line} className="block">
                    <Markup
                      text={line}
                      allAmber={
                        !titleLines.some((l) => l.includes("{")) && i === titleLines.length - 1
                      }
                    />
                  </span>
                ))}
              </Heading>
            </Reveal>
            <Reveal immediate delay={0.2}>
              <Text size="xl" className="text-ink-muted max-w-[500px]">
                {description}
              </Text>
            </Reveal>
            <Reveal immediate delay={0.3} className="flex flex-wrap gap-3">
              {actions.map((a, i) => (
                <Button
                  key={a.label}
                  href={a.href}
                  variant={a.variant ?? "primary"}
                  size="lg"
                  className={i === 0 ? "h-12 pr-1.5 pl-7" : "bg-surface/60 h-12 px-8"}
                >
                  {a.label}
                  {i === 0 && (
                    <span className="bg-canvas text-amber grid size-9 place-items-center rounded-full">
                      <ArrowRight aria-hidden className="size-4" />
                    </span>
                  )}
                </Button>
              ))}
            </Reveal>
            {trust && (
              <Reveal immediate delay={0.4}>
                <ul className="flex flex-wrap gap-x-7 gap-y-2">
                  {trust.map((t) => (
                    <TrustItem key={t} label={t} />
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          <Reveal immediate delay={0.25} className="relative lg:pb-12">
            <BrowserFrame url={mockup.url} version={mockup.version} status={mockup.status}>
              <div className="p-3">
                <CanvasMock {...mockup.canvas} className="min-h-[340px]" size="lg" />
              </div>
            </BrowserFrame>
            {/* The review thread floats over the frame's corner on desktop, stacks below on phones. */}
            <div className="mt-4 lg:absolute lg:right-[-1.5rem] lg:bottom-0 lg:mt-0 lg:w-[290px] lg:rotate-1">
              <ReviewPanel panel={mockup.panel} />
            </div>
          </Reveal>
        </Container>
      ) : (
        <Container className="space-y-5 text-center">
          {badge && (
            <Reveal immediate y={12}>
              <span className="border-line-strong bg-surface-2/80 text-ink text-body-sm inline-flex items-center gap-3 rounded-full border py-1.5 pr-4 pl-1.5">
                {badgeTag && (
                  <span className="bg-amber text-amber-ink rounded-full px-2.5 py-0.5 text-[11px] font-bold">
                    {badgeTag}
                  </span>
                )}
                {badge}
                <ArrowRight aria-hidden className="size-3.5" />
              </span>
            </Reveal>
          )}
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Reveal immediate delay={0.1}>
            <Heading as="h1" size="display" className="mx-auto max-w-none">
              {titleLines.map((line, i) => (
                <span key={line} className="block lg:whitespace-nowrap">
                  <Markup
                    text={line}
                    allAmber={
                      !titleLines.some((l) => l.includes("{")) && i === titleLines.length - 1
                    }
                  />
                </span>
              ))}
            </Heading>
          </Reveal>
          <Reveal immediate delay={0.2}>
            <Text
              size="xl"
              className={cn("text-ink-muted mx-auto", mockup ? "max-w-[600px]" : "max-w-[520px]")}
            >
              {description}
            </Text>
          </Reveal>
          <Reveal immediate delay={0.3} className="flex flex-wrap justify-center gap-3">
            {actions.map((a, i) => (
              <Button
                key={a.label}
                href={a.href}
                variant={a.variant ?? "primary"}
                size="lg"
                className={i === 0 ? "h-12 pr-1.5 pl-7" : "bg-surface/60 h-12 px-8"}
              >
                {a.label}
                {i === 0 && (
                  <span className="bg-canvas text-amber grid size-9 place-items-center rounded-full">
                    <ArrowRight aria-hidden className="size-4" />
                  </span>
                )}
              </Button>
            ))}
          </Reveal>
          {trust && (
            <Reveal immediate delay={0.4}>
              <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
                {trust.map((t) => (
                  <TrustItem key={t} label={t} />
                ))}
              </ul>
            </Reveal>
          )}
        </Container>
      )}
    </section>
  );
}
