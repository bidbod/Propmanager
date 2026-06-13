export default function Slide03WhatWeBuilt() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      {/* Strong blue gradient from right */}
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 65% 65% at 80% 50%, rgba(59,130,246,0.22) 0%, transparent 65%)"}} />
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex items-center px-[8vw]">
        <div style={{maxWidth: "55vw"}}>
          <p className="font-body text-primary font-bold mb-[2vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
            What We Built
          </p>
          <h2 className="font-display font-bold text-text leading-tight mb-[4vh]" style={{fontSize: "4.5vw", textWrap: "balance"}}>
            One platform for every workflow.
          </h2>
          <div className="h-[0.25vh] w-[8vw] bg-primary mb-[4vh]" />
          <p className="font-body text-muted leading-relaxed" style={{fontSize: "2.1vw", maxWidth: "50vw"}}>
            A multi-tenant SaaS platform that centralises every workflow a rental property manager touches — from lease signing to year-end tax exports.
          </p>

          {/* Three stat pills */}
          <div className="flex gap-[2.5vw] mt-[5vh]">
            <div className="flex flex-col">
              <span className="font-display font-bold text-primary" style={{fontSize: "4vw"}}>11</span>
              <span className="font-body text-muted" style={{fontSize: "1.5vw"}}>modules shipped</span>
            </div>
            <div className="w-[0.1vw] bg-white/10 self-stretch" />
            <div className="flex flex-col">
              <span className="font-display font-bold text-primary" style={{fontSize: "4vw"}}>2</span>
              <span className="font-body text-muted" style={{fontSize: "1.5vw"}}>user roles</span>
            </div>
            <div className="w-[0.1vw] bg-white/10 self-stretch" />
            <div className="flex flex-col">
              <span className="font-display font-bold text-primary" style={{fontSize: "4vw"}}>3</span>
              <span className="font-body text-muted" style={{fontSize: "1.5vw"}}>pricing tiers</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
