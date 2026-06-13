export default function Slide11DataModel() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex flex-col justify-center px-[8vw]">
        <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
          Data Model
        </p>
        <h2 className="font-display font-bold text-text mb-[4.5vh]" style={{fontSize: "3.8vw"}}>
          Core entities and relationships.
        </h2>

        <div className="flex gap-[4vw]" style={{maxWidth: "82vw"}}>
          {/* Left column */}
          <div className="flex flex-col gap-[1.5vh]" style={{flex: 1}}>
            {/* Row: users → properties */}
            <div className="flex items-center gap-[1.5vw]">
              <div className="rounded-[0.5vw] border border-primary/40 bg-primary/10 px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-primary" style={{fontSize: "1.6vw"}}>users</p>
              </div>
              <p className="text-muted font-body" style={{fontSize: "1.8vw"}}>&rarr;</p>
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>properties</p>
              </div>
              <p className="text-muted font-body" style={{fontSize: "1.8vw"}}>&rarr;</p>
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>tenants</p>
              </div>
            </div>
            {/* Row: tenants → leases → payments */}
            <div className="flex items-center gap-[1.5vw]">
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>tenants</p>
              </div>
              <p className="text-muted font-body" style={{fontSize: "1.8vw"}}>&rarr;</p>
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>leases</p>
              </div>
              <p className="text-muted font-body" style={{fontSize: "1.8vw"}}>&rarr;</p>
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>payments</p>
              </div>
            </div>
            {/* Row: properties → maintenance */}
            <div className="flex items-center gap-[1.5vw]">
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>properties</p>
              </div>
              <p className="text-muted font-body" style={{fontSize: "1.8vw"}}>&rarr;</p>
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>maintenance_requests</p>
              </div>
            </div>
            {/* Row: properties → receipts */}
            <div className="flex items-center gap-[1.5vw]">
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>properties</p>
              </div>
              <p className="text-muted font-body" style={{fontSize: "1.8vw"}}>&rarr;</p>
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>receipts</p>
              </div>
            </div>
            {/* Row: properties → listings → applications */}
            <div className="flex items-center gap-[1.5vw]">
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>properties</p>
              </div>
              <p className="text-muted font-body" style={{fontSize: "1.8vw"}}>&rarr;</p>
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>listings</p>
              </div>
              <p className="text-muted font-body" style={{fontSize: "1.8vw"}}>&rarr;</p>
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>applications</p>
              </div>
            </div>
            {/* Row: tenants ↔ message_threads */}
            <div className="flex items-center gap-[1.5vw]">
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>tenants</p>
              </div>
              <p className="text-muted font-body" style={{fontSize: "1.8vw"}}>&#8596;</p>
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>message_threads</p>
              </div>
              <p className="text-muted font-body" style={{fontSize: "1.8vw"}}>&rarr;</p>
              <div className="rounded-[0.5vw] border border-white/10 bg-white/[0.04] px-[1.5vw] py-[1vh]">
                <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>messages</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-[3vh] flex items-center gap-[1.5vw]">
          <div className="h-[0.15vh] w-[4vw] bg-primary/40" />
          <p className="font-body text-muted" style={{fontSize: "1.6vw"}}>
            Every table carries <span className="text-accent font-bold">ownerClerkUserId</span> — all queries are automatically scoped per manager.
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
