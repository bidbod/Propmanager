export default function Slide15Deployment() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080d1a]">
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 60% 55% at 25% 55%, rgba(59,130,246,0.14) 0%, transparent 65%)"}} />
      <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.06) 1px, transparent 1px)", backgroundSize: "3vw 3vw"}} />
      <div className="absolute top-0 left-0 right-0 h-[0.3vh] bg-primary opacity-80" />

      <div className="absolute inset-0 flex flex-col justify-center px-[8vw]">
        <p className="font-body text-primary font-bold mb-[1.5vh] tracking-widest" style={{fontSize: "1.2vw", textTransform: "uppercase", letterSpacing: "0.2em"}}>
          Deployment
        </p>
        <h2 className="font-display font-bold text-text mb-[5vh]" style={{fontSize: "3.8vw"}}>
          Hosted on Replit Autoscale.
        </h2>

        <div className="grid grid-cols-2 gap-[2.5vw]" style={{maxWidth: "78vw"}}>
          <div className="rounded-[0.8vw] border border-primary/25 bg-primary/[0.07] px-[2.5vw] py-[2.5vh]">
            <p className="font-display font-bold text-accent mb-[1vh]" style={{fontSize: "1.7vw"}}>Infrastructure</p>
            <p className="font-body text-text" style={{fontSize: "1.6vw"}}>Replit Autoscale</p>
            <p className="font-body text-muted mt-[0.6vh]" style={{fontSize: "1.4vw"}}>Scales to zero between requests — cost-efficient for early stage</p>
          </div>
          <div className="rounded-[0.8vw] border border-white/[0.08] bg-white/[0.03] px-[2.5vw] py-[2.5vh]">
            <p className="font-display font-bold text-text mb-[1vh]" style={{fontSize: "1.7vw"}}>Access control</p>
            <p className="font-body text-text" style={{fontSize: "1.6vw"}}>Password-protected</p>
            <p className="font-body text-muted mt-[0.6vh]" style={{fontSize: "1.4vw"}}>Restricted access during testing phase</p>
          </div>
          <div className="rounded-[0.8vw] border border-white/[0.08] bg-white/[0.03] px-[2.5vw] py-[2.5vh]">
            <p className="font-display font-bold text-text mb-[1vh]" style={{fontSize: "1.7vw"}}>Database</p>
            <p className="font-body text-text" style={{fontSize: "1.6vw"}}>Dev and prod are separate</p>
            <p className="font-body text-muted mt-[0.6vh]" style={{fontSize: "1.4vw"}}>Seed script available to populate production data</p>
          </div>
          <div className="rounded-[0.8vw] border border-white/[0.08] bg-white/[0.03] px-[2.5vw] py-[2.5vh]">
            <p className="font-display font-bold text-text mb-[1vh]" style={{fontSize: "1.7vw"}}>Domain</p>
            <p className="font-body text-text" style={{fontSize: "1.6vw"}}>.replit.app subdomain</p>
            <p className="font-body text-muted mt-[0.6vh]" style={{fontSize: "1.4vw"}}>Custom domain ready when needed</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.3vh] bg-primary opacity-20" />
    </div>
  );
}
