// The one background for the whole site: fixed behind every page, so all
// sections share it. Sections themselves stay transparent.
const SiteBackground = () => (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-ink">
        <div className="absolute -top-[25%] left-1/2 h-[70vh] w-[110vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgb(16_185_129/0.10),transparent_65%)] blur-3xl" />
        <div className="absolute -right-[15%] -bottom-[25%] h-[70vh] w-[60vw] bg-[radial-gradient(circle,rgb(139_92_246/0.07),transparent_65%)] blur-3xl" />
        <div className="absolute -bottom-[25%] -left-[15%] h-[60vh] w-[50vw] bg-[radial-gradient(circle,rgb(6_182_212/0.06),transparent_65%)] blur-3xl" />
        <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-overlay" />
    </div>
);

export default SiteBackground;
