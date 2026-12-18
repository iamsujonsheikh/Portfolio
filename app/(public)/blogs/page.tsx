import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

// Not linked from the nav or sitemap until the first article is published.
export const metadata: Metadata = {
  title: "Writing",
  description: "Articles by Sujon Sheikh on forward deployed engineering, AI and automation. Coming soon.",
  robots: { index: false },
};

const BlogsPage = () => {
  return (
    <section>
      <div className="mx-auto flex min-h-[80vh] max-w-6xl flex-col justify-center px-5 pt-32 pb-20 sm:px-8">
        <div className="flex items-center justify-between border-t border-white/15 pt-4 font-mono text-xs text-slate-500 uppercase">
          <span className="text-slate-200">Writing</span>
          <span>In progress</span>
        </div>
        <h1 className="mt-10 max-w-3xl text-5xl leading-[0.98] font-semibold tracking-tight text-white sm:text-7xl">
          Field notes from <span className="text-emerald-400">forward deployed</span> work. Soon.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-400">
          I&apos;m writing about deploying software close to customers, AI and automation. Check back soon.
        </p>
        <div className="mt-10">
          <Link href="/" className={buttonStyles("outline", "lg")}>
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogsPage;
