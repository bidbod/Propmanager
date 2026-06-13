export default function Slide04Personas() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex flex-col justify-center px-[8vw]">
        <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
          User Personas
        </p>
        <h2 className="font-display font-bold text-text mb-[5vh]" style={{fontSize: "3.8vw"}}>
          Two distinct roles, one platform.
        </h2>

        <div className="grid grid-cols-2 gap-[3vw]" style={{maxWidth: "82vw"}}>
          {/* Manager */}
          <div className="rounded-[1vw] border border-primary/30 bg-primary/[0.07] px-[3vw] py-[3.5vh] flex flex-col">
            <div className="flex items-center gap-[1.2vw] mb-[2.5vh]">
              <div className="w-[3vw] h-[3vw] rounded-[0.5vw] bg-primary/20 border border-primary/40 flex items-center justify-center">
                <span className="font-display font-bold text-primary" style={{fontSize: "1.4vw"}}>M</span>
              </div>
              <span className="font-display font-bold text-text" style={{fontSize: "2.2vw"}}>Manager</span>
            </div>
            <div className="h-[0.15vh] bg-primary/25 mb-[2.5vh]" />
            <p className="font-body text-muted mb-[2vh]" style={{fontSize: "1.6vw"}}>Owns the portfolio</p>
            <div className="flex flex-col gap-[1.2vh]">
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-primary shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>Manage leases and properties</p>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-primary shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>Collect rent and track expenses</p>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-primary shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>Post listings and review applications</p>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-primary shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>Scan receipts and export reports</p>
              </div>
            </div>
          </div>

          {/* Tenant */}
          <div className="rounded-[1vw] border border-white/[0.08] bg-white/[0.03] px-[3vw] py-[3.5vh] flex flex-col">
            <div className="flex items-center gap-[1.2vw] mb-[2.5vh]">
              <div className="w-[3vw] h-[3vw] rounded-[0.5vw] bg-white/[0.08] border border-white/10 flex items-center justify-center">
                <span className="font-display font-bold text-text" style={{fontSize: "1.4vw"}}>T</span>
              </div>
              <span className="font-display font-bold text-text" style={{fontSize: "2.2vw"}}>Tenant</span>
            </div>
            <div className="h-[0.15vh] bg-white/10 mb-[2.5vh]" />
            <p className="font-body text-muted mb-[2vh]" style={{fontSize: "1.6vw"}}>Dedicated portal access</p>
            <div className="flex flex-col gap-[1.2vh]">
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-accent shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>Pay rent online via Stripe</p>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-accent shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>Submit and track maintenance requests</p>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-accent shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>Sign leases digitally</p>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-accent shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>View documents and payment history</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
