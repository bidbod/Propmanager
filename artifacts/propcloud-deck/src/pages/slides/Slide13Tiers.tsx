export default function Slide13Tiers() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex flex-col justify-center px-[8vw]">
        <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
          Subscription Tiers
        </p>
        <h2 className="font-display font-bold text-text mb-[4.5vh]" style={{fontSize: "3.8vw"}}>
          Three tiers, enforced server-side.
        </h2>

        <div className="grid grid-cols-3 gap-[2.5vw]" style={{maxWidth: "82vw"}}>
          {/* Free */}
          <div className="rounded-[1vw] border border-white/[0.08] bg-white/[0.03] px-[2.5vw] py-[3vh] flex flex-col">
            <p className="font-body text-muted mb-[0.5vh]" style={{fontSize: "1.3vw", textTransform: "uppercase", letterSpacing: "0.15em"}}>Free</p>
            <p className="font-display font-bold text-text mb-[2.5vh]" style={{fontSize: "3.5vw"}}>$0<span className="text-muted" style={{fontSize: "1.5vw"}}>/mo</span></p>
            <div className="h-[0.1vh] bg-white/10 mb-[2vh]" />
            <div className="flex flex-col gap-[1.2vh]">
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-muted shrink-0" />
                <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>3 properties</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-muted shrink-0" />
                <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>20 AI receipt scans/mo</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-muted shrink-0" />
                <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Maintenance tracking</p>
              </div>
            </div>
          </div>

          {/* Pro — highlighted */}
          <div className="rounded-[1vw] border border-primary/40 bg-primary/[0.10] px-[2.5vw] py-[3vh] flex flex-col relative">
            <div className="absolute -top-[1.6vh] left-1/2 -translate-x-1/2 bg-primary px-[1.5vw] py-[0.5vh] rounded-full">
              <p className="font-display font-bold text-white" style={{fontSize: "1.1vw"}}>Current default</p>
            </div>
            <p className="font-body text-primary mb-[0.5vh]" style={{fontSize: "1.3vw", textTransform: "uppercase", letterSpacing: "0.15em"}}>Pro</p>
            <p className="font-display font-bold text-primary mb-[2.5vh]" style={{fontSize: "3.5vw"}}>$29<span className="text-muted" style={{fontSize: "1.5vw"}}>/mo</span></p>
            <div className="h-[0.1vh] bg-primary/30 mb-[2vh]" />
            <div className="flex flex-col gap-[1.2vh]">
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-primary shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.5vw"}}>Unlimited properties</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-primary shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.5vw"}}>Unlimited AI scans</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-primary shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.5vw"}}>E-signing leases</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-primary shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.5vw"}}>Custom reporting</p>
              </div>
            </div>
          </div>

          {/* Business */}
          <div className="rounded-[1vw] border border-white/[0.08] bg-white/[0.03] px-[2.5vw] py-[3vh] flex flex-col">
            <p className="font-body text-muted mb-[0.5vh]" style={{fontSize: "1.3vw", textTransform: "uppercase", letterSpacing: "0.15em"}}>Business</p>
            <p className="font-display font-bold text-text mb-[2.5vh]" style={{fontSize: "3.5vw"}}>$79<span className="text-muted" style={{fontSize: "1.5vw"}}>/mo</span></p>
            <div className="h-[0.1vh] bg-white/10 mb-[2vh]" />
            <div className="flex flex-col gap-[1.2vh]">
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-muted shrink-0" />
                <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Everything in Pro</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-muted shrink-0" />
                <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Multiple team members</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-muted shrink-0" />
                <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Custom branding</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-muted shrink-0" />
                <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Advanced analytics</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-[3vh] flex items-center gap-[1.5vw]">
          <div className="h-[0.15vh] w-[4vw] bg-primary/40" />
          <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Tier limits enforced server-side on every mutation — no client-side bypass possible.</p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
