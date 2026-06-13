export default function Slide08PaymentsLeases() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 55% 60% at 75% 45%, rgba(59,130,246,0.14) 0%, transparent 65%)"}} />
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex flex-col justify-center px-[8vw]">
        <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
          Payments &amp; Leases
        </p>
        <h2 className="font-display font-bold text-text mb-[5vh]" style={{fontSize: "3.8vw"}}>
          Stripe-powered rent collection with digital leases.
        </h2>

        <div className="grid grid-cols-2 gap-[3vw]" style={{maxWidth: "80vw"}}>
          {/* Payments */}
          <div className="rounded-[1vw] border border-primary/25 bg-primary/[0.06] px-[2.5vw] py-[3vh]">
            <p className="font-display font-bold text-accent mb-[2vh]" style={{fontSize: "2vw"}}>Payments</p>
            <div className="flex flex-col gap-[1.2vh]">
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-primary shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>Rent</p>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-primary shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>Deposit</p>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-primary shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>Late fee</p>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-primary shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>Other</p>
              </div>
            </div>
          </div>

          {/* Leases */}
          <div className="rounded-[1vw] border border-white/[0.08] bg-white/[0.03] px-[2.5vw] py-[3vh]">
            <p className="font-display font-bold text-text mb-[2vh]" style={{fontSize: "2vw"}}>Lease Lifecycle</p>
            <div className="flex flex-col gap-[1.8vh]">
              <div className="flex items-center gap-[1.5vw]">
                <div className="px-[1vw] py-[0.4vh] rounded-full border border-white/20 bg-white/[0.05]">
                  <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>draft</p>
                </div>
                <div className="h-[0.1vh] flex-1 bg-white/15" />
                <div className="px-[1vw] py-[0.4vh] rounded-full border border-primary/40 bg-primary/10">
                  <p className="font-body text-primary" style={{fontSize: "1.4vw"}}>active</p>
                </div>
                <div className="h-[0.1vh] flex-1 bg-white/15" />
                <div className="px-[1vw] py-[0.4vh] rounded-full border border-white/20 bg-white/[0.05]">
                  <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>expired</p>
                </div>
              </div>
              <div className="h-[0.1vh] bg-white/10 mt-[0.5vh]" />
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-accent shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>E-signature by tenant and manager</p>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-accent shrink-0" />
                <p className="font-body text-text" style={{fontSize: "1.7vw"}}>Document URL attached to lease record</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
