export default function Slide02Problem() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 50% 50% at 20% 50%, rgba(59,130,246,0.10) 0%, transparent 70%)"}} />
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex flex-col justify-center px-[8vw]">
        {/* Section label */}
        <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
          The Problem
        </p>
        <h2 className="font-display font-bold text-text leading-tight mb-[5vh]" style={{fontSize: "4vw", maxWidth: "55vw"}}>
          Property managers juggle too many disconnected tools.
        </h2>

        {/* Four problem items in 2x2 grid */}
        <div className="grid grid-cols-2 gap-[2vw]" style={{maxWidth: "72vw"}}>
          <div className="flex items-start gap-[1.5vw] bg-white/[0.04] rounded-[0.8vw] border border-white/[0.07] px-[2vw] py-[2vh]">
            <div className="w-[0.4vw] rounded-full bg-primary/60 self-stretch shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Rent tracking in Excel</p>
              <p className="font-body text-muted mt-[0.5vh]" style={{fontSize: "1.5vw"}}>Manual, error-prone, no history</p>
            </div>
          </div>
          <div className="flex items-start gap-[1.5vw] bg-white/[0.04] rounded-[0.8vw] border border-white/[0.07] px-[2vw] py-[2vh]">
            <div className="w-[0.4vw] rounded-full bg-primary/60 self-stretch shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Maintenance via text message</p>
              <p className="font-body text-muted mt-[0.5vh]" style={{fontSize: "1.5vw"}}>No tracking, no accountability</p>
            </div>
          </div>
          <div className="flex items-start gap-[1.5vw] bg-white/[0.04] rounded-[0.8vw] border border-white/[0.07] px-[2vw] py-[2vh]">
            <div className="w-[0.4vw] rounded-full bg-primary/60 self-stretch shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Receipts in a shoebox</p>
              <p className="font-body text-muted mt-[0.5vh]" style={{fontSize: "1.5vw"}}>Tax time is a nightmare</p>
            </div>
          </div>
          <div className="flex items-start gap-[1.5vw] bg-white/[0.04] rounded-[0.8vw] border border-white/[0.07] px-[2vw] py-[2vh]">
            <div className="w-[0.4vw] rounded-full bg-primary/60 self-stretch shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Leases emailed as PDFs</p>
              <p className="font-body text-muted mt-[0.5vh]" style={{fontSize: "1.5vw"}}>No e-signing, no version control</p>
            </div>
          </div>
        </div>

        <div className="mt-[4vh] flex items-center gap-[1.5vw]">
          <div className="h-[0.15vh] w-[4vw] bg-primary/40" />
          <p className="font-body text-muted" style={{fontSize: "1.7vw"}}>No single tool connects it all.</p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
