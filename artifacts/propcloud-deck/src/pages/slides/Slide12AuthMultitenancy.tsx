export default function Slide12AuthMultitenancy() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 55% 60% at 20% 55%, rgba(59,130,246,0.14) 0%, transparent 65%)"}} />
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex items-center px-[8vw] gap-[5vw]">
        {/* Left */}
        <div style={{minWidth: "35vw"}}>
          <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
            Auth &amp; Multi-tenancy
          </p>
          <h2 className="font-display font-bold text-text leading-tight mb-[3vh]" style={{fontSize: "3.8vw", textWrap: "balance"}}>
            Row-level isolation by design.
          </h2>
          <div className="h-[0.25vh] w-[6vw] bg-primary mb-[3vh]" />
          <p className="font-body text-muted leading-relaxed" style={{fontSize: "1.7vw"}}>
            No row from one manager is ever visible to another. Every mutation is scoped server-side before it reaches the database.
          </p>
        </div>

        {/* Right: key points */}
        <div className="flex flex-col gap-[2.2vh]" style={{flex: 1}}>
          <div className="bg-primary/[0.08] border border-primary/25 rounded-[0.8vw] px-[2.5vw] py-[2.2vh]">
            <p className="font-display font-bold text-text mb-[0.8vh]" style={{fontSize: "1.9vw"}}>Clerk handles auth</p>
            <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Sign-in, session tokens, JWT verification, and roles all delegated to Clerk</p>
          </div>
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-[0.8vw] px-[2.5vw] py-[2.2vh]">
            <p className="font-display font-bold text-text mb-[0.8vh]" style={{fontSize: "1.9vw"}}>ownerClerkUserId on every row</p>
            <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>All queries filtered server-side — no client-side trust for data isolation</p>
          </div>
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-[0.8vw] px-[2.5vw] py-[2.2vh]">
            <p className="font-display font-bold text-text mb-[0.8vh]" style={{fontSize: "1.9vw"}}>Tenant portal scoped separately</p>
            <p className="font-body text-muted" style={{fontSize: "1.5vw"}}>Tenants access only their own lease, payments, and requests</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
