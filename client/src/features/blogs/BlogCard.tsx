// Size and border classes differ slightly between cards; `layout` picks the set.
const LAYOUTS = [
  "xl:w-[30%] xl:h-[450px] 2xl:h-[450px] 2xl:w-[32%] p-4 flex flex-col gap-3 rounded-2xl bg-gradient-to-br from-white/15 via-white/5 to-white/10 backdrop-blur-2xl shadow-2xl shadow-black/40 hover:scale-[1.02] transition-all duration-300",
  "w-[30%] h-[450px] 2xl:h-[450px] 2xl:w-[32%] p-4 flex flex-col gap-3 rounded-2xl border border-white/20 bg-gradient-to-br from-white/15 via-white/5 to-white/10 backdrop-blur-2xl shadow-2xl shadow-black/40 hover:scale-[1.02] transition-all duration-300",
];

type Props = {
  image: string;
  alt: string;
  date: string;
  title: string;
  summary: string;
  layout: number;
};

const BlogCard = ({ image, alt, date, title, summary, layout }: Props) => (
  <div className={`relative text-white font-poppins ${LAYOUTS[layout]}`}>
    {/* Image Wrapper */}
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
    <div className="w-full  h-[55%] rounded-2xl overflow-hidden">
      <img src={image} className="w-full h-full object-cover" alt={alt} />
    </div>

    <p className="text-sm text-center text-gray-400">{date}</p>

    <h2 className="font-semibold text-xl leading-snug ">{title}</h2>

    <p className="text-gray-300 line-clamp-2">{summary}</p>
  </div>
);

export default BlogCard;
