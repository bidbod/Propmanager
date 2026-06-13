export default function Slide07TenantPortal() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex items-center px-[8vw] gap-[5vw]">
        {/* Left */}
        <div style={{minWidth: "38vw", maxWidth: "42vw"}}>
          <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
            Tenant Portal
          </p>
          <h2 className="font-display font-bold text-text leading-tight mb-[3vh]" style={{fontSize: "4vw", textWrap: "balance"}}>
            Tenants get a dedicated app.
          </h2>
          <div className="h-[0.25vh] w-[6vw] bg-primary mb-[3.5vh]" />
          <p className="font-body text-muted leading-relaxed" style={{fontSize: "1.8vw"}}>
            A self-service portal separate from the manager dashboard, scoped entirely to the tenant's own data.
          </p>
        </div>

        {/* Right: feature list */}
        <div className="flex flex-col gap-[1.8vh]" style={{flex: 1}}>
          <div className="flex items-center gap-[1.8vw] bg-white/[0.04] rounded-[0.8vw] border border-white/[0.07] px-[2vw] py-[2vh]">
            <div className="w-[0.4vw] self-stretch rounded-full bg-primary shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.9vw"}}>Pay rent online</p>
              <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Stripe-powered checkout, full payment history</p>
            </div>
          </div>
          <div className="flex items-center gap-[1.8vw] bg-white/[0.04] rounded-[0.8vw] border border-white/[0.07] px-[2vw] py-[2vh]">
            <div className="w-[0.4vw] self-stretch rounded-full bg-primary shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.9vw"}}>Submit maintenance requests</p>
              <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Track progress from open to resolved</p>
            </div>
          </div>
          <div className="flex items-center gap-[1.8vw] bg-white/[0.04] rounded-[0.8vw] border border-white/[0.07] px-[2vw] py-[2vh]">
            <div className="w-[0.4vw] self-stretch rounded-full bg-primary shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.9vw"}}>Sign leases digitally</p>
              <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>E-signatures, no printing required</p>
            </div>
          </div>
          <div className="flex items-center gap-[1.8vw] bg-white/[0.04] rounded-[0.8vw] border border-white/[0.07] px-[2vw] py-[2vh]">
            <div className="w-[0.4vw] self-stretch rounded-full bg-primary shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.9vw"}}>View documents</p>
              <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Lease agreements, receipts, payment records</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
