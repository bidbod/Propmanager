export default function Slide14Testing() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 50% 55% at 80% 50%, rgba(59,130,246,0.12) 0%, transparent 65%)"}} />
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex items-center px-[8vw] gap-[5vw]">
        {/* Left: headline + stat */}
        <div style={{minWidth: "30vw"}}>
          <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
            Testing
          </p>
          <h2 className="font-display font-bold text-text leading-tight mb-[3vh]" style={{fontSize: "3.8vw", textWrap: "balance"}}>
            End-to-end test suite.
          </h2>
          <div className="h-[0.25vh] w-[5vw] bg-primary mb-[3vh]" />
          <div className="flex items-baseline gap-[1vw]">
            <span className="font-display font-bold text-primary" style={{fontSize: "9vw", lineHeight: 1}}>5</span>
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "2vw"}}>batches</p>
              <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>all passing</p>
            </div>
          </div>
        </div>

        {/* Right: batch list */}
        <div className="flex flex-col gap-[1.5vh]" style={{flex: 1}}>
          <div className="flex items-center gap-[2vw] bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[2vw] py-[1.8vh]">
            <div className="px-[1.2vw] py-[0.5vh] rounded-[0.4vw] bg-primary/15 border border-primary/30">
              <p className="font-display font-bold text-primary" style={{fontSize: "1.4vw"}}>A</p>
            </div>
            <p className="font-display font-bold text-text" style={{fontSize: "1.7vw"}}>Properties + Tenants + Maintenance</p>
            <div className="ml-auto px-[1vw] py-[0.4vh] rounded-full bg-emerald-500/15 border border-emerald-500/30">
              <p className="font-body text-emerald-400" style={{fontSize: "1.2vw"}}>passing</p>
            </div>
          </div>
          <div className="flex items-center gap-[2vw] bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[2vw] py-[1.8vh]">
            <div className="px-[1.2vw] py-[0.5vh] rounded-[0.4vw] bg-primary/15 border border-primary/30">
              <p className="font-display font-bold text-primary" style={{fontSize: "1.4vw"}}>B</p>
            </div>
            <p className="font-display font-bold text-text" style={{fontSize: "1.7vw"}}>Listings + Leases</p>
            <div className="ml-auto px-[1vw] py-[0.4vh] rounded-full bg-emerald-500/15 border border-emerald-500/30">
              <p className="font-body text-emerald-400" style={{fontSize: "1.2vw"}}>passing</p>
            </div>
          </div>
          <div className="flex items-center gap-[2vw] bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[2vw] py-[1.8vh]">
            <div className="px-[1.2vw] py-[0.5vh] rounded-[0.4vw] bg-primary/15 border border-primary/30">
              <p className="font-display font-bold text-primary" style={{fontSize: "1.4vw"}}>C</p>
            </div>
            <p className="font-display font-bold text-text" style={{fontSize: "1.7vw"}}>Payments + Receipts</p>
            <div className="ml-auto px-[1vw] py-[0.4vh] rounded-full bg-emerald-500/15 border border-emerald-500/30">
              <p className="font-body text-emerald-400" style={{fontSize: "1.2vw"}}>passing</p>
            </div>
          </div>
          <div className="flex items-center gap-[2vw] bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[2vw] py-[1.8vh]">
            <div className="px-[1.2vw] py-[0.5vh] rounded-[0.4vw] bg-primary/15 border border-primary/30">
              <p className="font-display font-bold text-primary" style={{fontSize: "1.4vw"}}>D</p>
            </div>
            <p className="font-display font-bold text-text" style={{fontSize: "1.7vw"}}>Messages + Settings</p>
            <div className="ml-auto px-[1vw] py-[0.4vh] rounded-full bg-emerald-500/15 border border-emerald-500/30">
              <p className="font-body text-emerald-400" style={{fontSize: "1.2vw"}}>passing</p>
            </div>
          </div>
          <div className="flex items-center gap-[2vw] bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[2vw] py-[1.8vh]">
            <div className="px-[1.2vw] py-[0.5vh] rounded-[0.4vw] bg-primary/15 border border-primary/30">
              <p className="font-display font-bold text-primary" style={{fontSize: "1.4vw"}}>E</p>
            </div>
            <p className="font-display font-bold text-text" style={{fontSize: "1.7vw"}}>Tenant portal + tier limit enforcement</p>
            <div className="ml-auto px-[1vw] py-[0.4vh] rounded-full bg-emerald-500/15 border border-emerald-500/30">
              <p className="font-body text-emerald-400" style={{fontSize: "1.2vw"}}>passing</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
