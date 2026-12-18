import SiteBackground from "@/components/layout/SiteBackground";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";

const PublicLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div id="top" className="relative isolate min-h-screen">
            <SiteBackground />
            {/* Lets keyboard / screen-reader users jump past the navigation */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-brand-light focus:px-4 focus:py-2 focus:text-ink"
            >
                Skip to content
            </a>

            <SiteHeader />

            <main id="main-content">{children}</main>

            <SiteFooter />
        </div>
    );
};

export default PublicLayout;
