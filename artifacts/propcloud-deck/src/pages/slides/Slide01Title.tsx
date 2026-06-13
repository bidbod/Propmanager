export default function Slide01Title() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      {/* Gradient orb background */}
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 70% 60% at 60% 50%, rgba(59,130,246,0.18) 0%, transparent 70%)"}} />
      {/* Dot grid */}
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.08) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      {/* Left content block */}
      <div className="absolute left-[8vw] top-1/2 -translate-y-1/2 flex flex-col">
        {/* Logo mark */}
        <div className="flex items-center gap-[1.2vw] mb-[4vh]">
          <div className="w-[3.5vw] h-[3.5vw] rounded-[0.6vw] bg-primary flex items-center justify-center">
            <span className="font-display font-bold text-white" style={{fontSize: "1.8vw"}}>P</span>
          </div>
          <span className="font-display font-bold text-text" style={{fontSize: "1.8vw", letterSpacing: "-0.01em"}}>Propcloud</span>
        </div>

        <h1 className="font-display font-bold text-text leading-none tracking-tight" style={{fontSize: "6.5vw", maxWidth: "52vw", textWrap: "balance"}}>
          Property<br />Management<br />
          <span className="text-primary">SaaS</span>
        </h1>

        <div className="mt-[3.5vh] h-[0.25vh] w-[12vw] bg-primary opacity-60" />

        <p className="mt-[2.5vh] font-body text-muted" style={{fontSize: "1.8vw"}}>
          Internal team overview
        </p>
        <p className="mt-[0.8vh] font-body text-muted" style={{fontSize: "1.6vw", opacity: 0.6}}>
          June 2026
        </p>
      </div>

      {/* Right decorative grid */}
      <div className="absolute right-[5vw] top-[10vh] bottom-[10vh] w-[30vw] flex flex-col gap-[2vh]">
        <div className="flex gap-[2vw] h-full">
          <div className="flex flex-col gap-[2vh] flex-1">
            <div className="flex-1 rounded-[0.8vw] border border-white/5 bg-white/[0.03]" />
            <div className="flex-[2] rounded-[0.8vw] border border-primary/20 bg-primary/5" />
          </div>
          <div className="flex flex-col gap-[2vh] flex-1">
            <div className="flex-[2] rounded-[0.8vw] border border-primary/20 bg-primary/5" />
            <div className="flex-1 rounded-[0.8vw] border border-white/5 bg-white/[0.03]" />
          </div>
        </div>
      </div>

      {/* Bottom rule */}
      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
