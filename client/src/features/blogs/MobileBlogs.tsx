import { Search } from "lucide-react";
import { posts } from "../../content/blogs";

/** /blogs on phones. */
const MobileBlogs = () => (
  // Top padding clears the 64px header and leaves 48px.
  <div className="flex flex-col gap-8 px-5 pb-8 pt-28 font-poppins">
    <div className="flex flex-col gap-4">
      <h1 className="font-garotaSans text-[34px] font-normal leading-[42px] text-fg">Blogs</h1>
      <div className="flex h-12 items-center gap-2.5 rounded-lg border border-accent-deep bg-surface px-3.5 focus-within:border-accent">
        <Search size={20} strokeWidth={1.8} className="shrink-0 text-fg-subtle" aria-hidden="true" />
        {/* Not wired up yet, the same as on larger screens. */}
        <input
          type="search"
          aria-label="Search blogs"
          placeholder="Search"
          className="h-full min-w-0 flex-1 bg-transparent text-base text-fg"
        />
      </div>
    </div>
    <div className="flex flex-col gap-4">
      {posts.map(({ image, alt, date, title, summary }) => (
        <article
          key={title}
          className="overflow-hidden rounded-2xl border border-fg/16 bg-linear-140 from-surface-raised to-bg"
        >
          <img src={image} alt={alt} loading="lazy" className="h-47 w-full object-cover" />
          <div className="flex flex-col gap-2 p-4">
            <p className="text-xs text-fg-subtle">{date}</p>
            <h2 className="text-[17px] font-semibold leading-6 text-fg">{title}</h2>
            <p className="line-clamp-2 text-sm leading-[22px] text-fg-muted">{summary}</p>
          </div>
        </article>
      ))}
    </div>
  </div>
);

export default MobileBlogs;
