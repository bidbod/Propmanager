export default function Slide16Roadmap() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 65% 65% at 75% 50%, rgba(59,130,246,0.18) 0%, transparent 65%)"}} />
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex items-center px-[8vw] gap-[5vw]">
        {/* Left */}
        <div style={{minWidth: "28vw"}}>
          <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
            Roadmap
          </p>
          <h2 className="font-display font-bold text-text leading-tight mb-[3vh]" style={{fontSize: "3.8vw", textWrap: "balance"}}>
            Next priorities.
          </h2>
          <div className="h-[0.25vh] w-[5vw] bg-primary mb-[3vh]" />
          <div className="flex items-center gap-[1vw]">
            <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-primary" />
            <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Planned</p>
          </div>
        </div>

        {/* Right: roadmap items */}
        <div className="flex flex-col gap-[1.8vh]" style={{flex: 1}}>
          <div className="flex items-center gap-[2vw] bg-primary/[0.08] border border-primary/25 rounded-[0.8vw] px-[2.5vw] py-[2vh]">
            <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-primary shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Stripe subscription billing</p>
              <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>Live checkout + subscription management UI</p>
            </div>
          </div>
          <div className="flex items-center gap-[2vw] bg-white/[0.03] border border-white/[0.07] rounded-[0.8vw] px-[2.5vw] py-[2vh]">
            <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-primary/50 shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>SMS / push notifications</p>
              <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>Maintenance status updates for tenants</p>
            </div>
          </div>
          <div className="flex items-center gap-[2vw] bg-white/[0.03] border border-white/[0.07] rounded-[0.8vw] px-[2.5vw] py-[2vh]">
            <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-primary/50 shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Year-end accounting export</p>
              <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>CSV / QuickBooks-compatible format</p>
            </div>
          </div>
          <div className="flex items-center gap-[2vw] bg-white/[0.03] border border-white/[0.07] rounded-[0.8vw] px-[2.5vw] py-[2vh]">
            <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-primary/50 shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Mobile app</p>
              <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>Expo — iOS and Android</p>
            </div>
          </div>
          <div className="flex items-center gap-[2vw] bg-white/[0.03] border border-white/[0.07] rounded-[0.8vw] px-[2.5vw] py-[2vh]">
            <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-primary/50 shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Vendor management</p>
              <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>Contractors for maintenance work orders</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
