import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";

export default function BlogSection() {
  return (
    <section className="section-padding" style={{ background: "var(--color-cream)" }}>
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="section-label mb-3">Latest News</p>
            <h2 className="section-title">From Our Blog</h2>
          </div>
          <Link href="/blog" className="btn-outline shrink-0">View All Posts <ArrowRight className="w-4 h-4" /></Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <article key={post.title} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="aspect-video overflow-hidden relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4">
                  <span className="text-white text-xs font-semibold px-3 py-1.5 rounded-full" style={{ background: "var(--color-primary)" }}>{post.category}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4 text-xs" style={{ color: "rgba(27,45,35,0.4)" }}>
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{post.date}</span>
                  <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" />{post.author}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 leading-snug transition-colors" style={{ fontFamily: "var(--font-display)", color: "var(--color-dark)" }}>
                  {post.title}
                </h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(27,45,35,0.6)" }}>{post.excerpt}</p>
                <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all" style={{ color: "var(--color-primary)" }}>
                  Read More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
