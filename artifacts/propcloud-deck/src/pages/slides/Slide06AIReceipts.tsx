export default function Slide06AIReceipts() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 60% 55% at 30% 55%, rgba(59,130,246,0.16) 0%, transparent 65%)"}} />
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex flex-col justify-center px-[8vw]">
        <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
          AI Receipt Scanning
        </p>
        <h2 className="font-display font-bold text-text leading-tight mb-[4vh]" style={{fontSize: "4vw", maxWidth: "60vw", textWrap: "balance"}}>
          Upload a receipt. The AI does the rest.
        </h2>

        <div className="flex gap-[3vw]" style={{maxWidth: "80vw"}}>
          {/* Flow steps */}
          <div className="flex flex-col gap-[2vh]" style={{flex: 1}}>
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[2.5vw] h-[2.5vw] rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center shrink-0">
                <span className="font-display font-bold text-primary" style={{fontSize: "1.2vw"}}>1</span>
              </div>
              <div>
                <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Upload a photo</p>
                <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Hardware store, contractor, insurance — any receipt</p>
              </div>
            </div>
            <div className="ml-[1.25vw] w-[0.1vw] h-[2vh] bg-primary/30" />
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[2.5vw] h-[2.5vw] rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center shrink-0">
                <span className="font-display font-bold text-primary" style={{fontSize: "1.2vw"}}>2</span>
              </div>
              <div>
                <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>AI extracts data</p>
                <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Amount, vendor, date — auto-categorised</p>
              </div>
            </div>
            <div className="ml-[1.25vw] w-[0.1vw] h-[2vh] bg-primary/30" />
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[2.5vw] h-[2.5vw] rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center shrink-0">
                <span className="font-display font-bold text-primary" style={{fontSize: "1.2vw"}}>3</span>
              </div>
              <div>
                <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Logged to the property</p>
                <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Expense history ready for tax exports</p>
              </div>
            </div>
          </div>

          {/* Right: scan limits */}
          <div className="flex flex-col gap-[1.5vh]" style={{minWidth: "28vw"}}>
            <div className="rounded-[0.8vw] border border-white/[0.08] bg-white/[0.03] px-[2.5vw] py-[2.5vh]">
              <p className="font-body text-muted mb-[0.5vh]" style={{fontSize: "1.4vw"}}>Free tier</p>
              <p className="font-display font-bold text-text" style={{fontSize: "2.8vw"}}>20 scans</p>
              <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>per month</p>
            </div>
            <div className="rounded-[0.8vw] border border-primary/30 bg-primary/[0.08] px-[2.5vw] py-[2.5vh]">
              <p className="font-body text-accent mb-[0.5vh]" style={{fontSize: "1.4vw"}}>Pro / Business</p>
              <p className="font-display font-bold text-primary" style={{fontSize: "2.8vw"}}>Unlimited</p>
              <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>scans included</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
