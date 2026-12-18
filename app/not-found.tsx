import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SiteBackground from "@/components/layout/SiteBackground";
import { buttonStyles } from "@/components/ui/button";

const NotFoundPage = () => {
    return (
        <main className="relative isolate flex min-h-dvh items-center overflow-hidden px-5">
            <SiteBackground />
            <div className="relative mx-auto w-full max-w-3xl">
                <p className="font-mono text-sm text-emerald-400">HTTP 404 · route not found</p>
                <h1 className="mt-4 text-6xl leading-none font-semibold tracking-tight text-white sm:text-8xl">Nothing deployed here.</h1>
                <p className="mt-6 text-lg text-slate-400">This page doesn&apos;t exist or has moved.</p>
                <Link href="/" className={buttonStyles("primary", "lg", "mt-10")}>
                    <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                    Back to home
                </Link>
            </div>
        </main>
    );
};

export default NotFoundPage;
