export default function Slide05Features() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 50% 60% at 85% 50%, rgba(59,130,246,0.12) 0%, transparent 65%)"}} />
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex px-[8vw] items-center gap-[6vw]">
        {/* Left: headline + big number */}
        <div style={{minWidth: "28vw"}}>
          <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
            Feature Set
          </p>
          <h2 className="font-display font-bold text-text leading-none mb-[3vh]" style={{fontSize: "3.8vw"}}>
            11 modules shipped at launch.
          </h2>
          <div className="h-[0.25vh] w-[6vw] bg-primary mb-[3vh]" />
          <span className="font-display font-bold text-primary" style={{fontSize: "9vw", lineHeight: 1}}>11</span>
        </div>

        {/* Right: module grid */}
        <div className="grid grid-cols-3 gap-[1.2vw]" style={{flex: 1}}>
          <div className="bg-primary/10 border border-primary/25 rounded-[0.7vw] px-[1.5vw] py-[1.8vh]">
            <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>Properties</p>
          </div>
          <div className="bg-primary/10 border border-primary/25 rounded-[0.7vw] px-[1.5vw] py-[1.8vh]">
            <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>Tenants</p>
          </div>
          <div className="bg-primary/10 border border-primary/25 rounded-[0.7vw] px-[1.5vw] py-[1.8vh]">
            <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>Leases</p>
          </div>
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[1.5vw] py-[1.8vh]">
            <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>Payments</p>
          </div>
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[1.5vw] py-[1.8vh]">
            <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>
              Receipts <span className="text-accent" style={{fontSize: "1.2vw"}}>(AI)</span>
            </p>
          </div>
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[1.5vw] py-[1.8vh]">
            <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>Maintenance</p>
          </div>
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[1.5vw] py-[1.8vh]">
            <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>Messages</p>
          </div>
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[1.5vw] py-[1.8vh]">
            <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>Listings</p>
          </div>
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[1.5vw] py-[1.8vh]">
            <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>Applications</p>
          </div>
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[1.5vw] py-[1.8vh]">
            <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>Reports</p>
          </div>
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-[0.7vw] px-[1.5vw] py-[1.8vh]">
            <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>Settings</p>
          </div>
          <div className="rounded-[0.7vw] border border-dashed border-white/10 px-[1.5vw] py-[1.8vh] flex items-center justify-center">
            <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>+ more on roadmap</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
