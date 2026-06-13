export default function Slide10Architecture() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 55% 50% at 80% 50%, rgba(59,130,246,0.12) 0%, transparent 65%)"}} />
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex items-center px-[8vw] gap-[5vw]">
        {/* Left */}
        <div style={{minWidth: "26vw"}}>
          <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
            Architecture
          </p>
          <h2 className="font-display font-bold text-text leading-tight mb-[3vh]" style={{fontSize: "3.8vw", textWrap: "balance"}}>
            pnpm monorepo.
          </h2>
          <div className="h-[0.25vh] w-[5vw] bg-primary mb-[3vh]" />
          <p className="font-body text-muted leading-relaxed" style={{fontSize: "1.7vw"}}>
            Five packages — two artifacts, three shared libraries — all versioned and built together.
          </p>
        </div>

        {/* Right: package tree */}
        <div className="flex flex-col gap-[1.5vh]" style={{flex: 1}}>
          <div className="rounded-[0.8vw] border border-primary/30 bg-primary/[0.08] px-[2.5vw] py-[2vh] flex items-center gap-[2vw]">
            <div className="w-[0.4vw] self-stretch rounded-full bg-primary shrink-0" />
            <div>
              <p className="font-display font-bold text-primary" style={{fontSize: "1.6vw"}}>artifacts/propcloud-web</p>
              <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>React SPA — manager + tenant interfaces</p>
            </div>
          </div>
          <div className="rounded-[0.8vw] border border-primary/30 bg-primary/[0.08] px-[2.5vw] py-[2vh] flex items-center gap-[2vw]">
            <div className="w-[0.4vw] self-stretch rounded-full bg-primary shrink-0" />
            <div>
              <p className="font-display font-bold text-primary" style={{fontSize: "1.6vw"}}>artifacts/api-server</p>
              <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>Express REST API — 11 route modules</p>
            </div>
          </div>
          <div className="rounded-[0.8vw] border border-white/[0.07] bg-white/[0.03] px-[2.5vw] py-[2vh] flex items-center gap-[2vw]">
            <div className="w-[0.4vw] self-stretch rounded-full bg-accent/60 shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>lib/db</p>
              <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>Drizzle schema + migrations + seed script</p>
            </div>
          </div>
          <div className="rounded-[0.8vw] border border-white/[0.07] bg-white/[0.03] px-[2.5vw] py-[2vh] flex items-center gap-[2vw]">
            <div className="w-[0.4vw] self-stretch rounded-full bg-accent/60 shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>lib/api-spec</p>
              <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>OpenAPI 3 spec + Orval codegen</p>
            </div>
          </div>
          <div className="rounded-[0.8vw] border border-white/[0.07] bg-white/[0.03] px-[2.5vw] py-[2vh] flex items-center gap-[2vw]">
            <div className="w-[0.4vw] self-stretch rounded-full bg-accent/60 shrink-0" />
            <div>
              <p className="font-display font-bold text-text" style={{fontSize: "1.6vw"}}>lib/api-client-react</p>
              <p className="font-body text-muted" style={{fontSize: "1.4vw"}}>Generated React Query hooks consumed by the SPA</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
