export default function Slide09TechStack() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 50% 60% at 15% 50%, rgba(59,130,246,0.13) 0%, transparent 65%)"}} />
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex flex-col justify-center px-[8vw]">
        <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
          Tech Stack
        </p>
        <h2 className="font-display font-bold text-text mb-[4vh]" style={{fontSize: "3.8vw"}}>
          Modern, type-safe, full-stack TypeScript.
        </h2>

        <div className="grid grid-cols-3 gap-[1.8vw]" style={{maxWidth: "82vw"}}>
          <div className="rounded-[0.8vw] border border-primary/25 bg-primary/[0.07] px-[2vw] py-[2.2vh]">
            <p className="font-body text-primary mb-[0.8vh] font-bold" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.15em"}}>Frontend</p>
            <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>React 19 + Vite</p>
            <p className="font-body text-muted mt-[0.5vh]" style={{fontSize: "1.5vw"}}>Tailwind CSS + shadcn/ui</p>
          </div>
          <div className="rounded-[0.8vw] border border-primary/25 bg-primary/[0.07] px-[2vw] py-[2.2vh]">
            <p className="font-body text-primary mb-[0.8vh] font-bold" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.15em"}}>Backend</p>
            <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Express 5</p>
            <p className="font-body text-muted mt-[0.5vh]" style={{fontSize: "1.5vw"}}>TypeScript + Drizzle ORM</p>
          </div>
          <div className="rounded-[0.8vw] border border-primary/25 bg-primary/[0.07] px-[2vw] py-[2.2vh]">
            <p className="font-body text-primary mb-[0.8vh] font-bold" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.15em"}}>Database</p>
            <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>PostgreSQL</p>
            <p className="font-body text-muted mt-[0.5vh]" style={{fontSize: "1.5vw"}}>Replit-managed, Drizzle migrations</p>
          </div>
          <div className="rounded-[0.8vw] border border-white/[0.08] bg-white/[0.03] px-[2vw] py-[2.2vh]">
            <p className="font-body text-muted mb-[0.8vh] font-bold" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.15em"}}>Auth</p>
            <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Clerk</p>
            <p className="font-body text-muted mt-[0.5vh]" style={{fontSize: "1.5vw"}}>Multi-tenant, role-based</p>
          </div>
          <div className="rounded-[0.8vw] border border-white/[0.08] bg-white/[0.03] px-[2vw] py-[2.2vh]">
            <p className="font-body text-muted mb-[0.8vh] font-bold" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.15em"}}>Payments</p>
            <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>Stripe</p>
            <p className="font-body text-muted mt-[0.5vh]" style={{fontSize: "1.5vw"}}>Rent collection + subscriptions</p>
          </div>
          <div className="rounded-[0.8vw] border border-white/[0.08] bg-white/[0.03] px-[2vw] py-[2.2vh]">
            <p className="font-body text-muted mb-[0.8vh] font-bold" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.15em"}}>API</p>
            <p className="font-display font-bold text-text" style={{fontSize: "1.8vw"}}>OpenAPI 3</p>
            <p className="font-body text-muted mt-[0.5vh]" style={{fontSize: "1.5vw"}}>Orval-generated React Query hooks</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
