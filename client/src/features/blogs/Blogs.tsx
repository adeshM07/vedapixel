
import { Search } from "lucide-react";
import { Container } from "../../components/ui/Container";
import { posts } from "../../content/blogs";
import BlogCard from "./BlogCard";
import { useViewport } from "../../hooks/useViewport";
import MobileBlogs from "./MobileBlogs";

const Blogs = () => {
  const isPhone = useViewport((w) => w < 768);
  if (isPhone) return <MobileBlogs />;

  return (
    <Container className="mt-30 md:mt-45 lg:mt-[192px]  w-full flex flex-col gap-20">
      <h1 className="sr-only">Blogs</h1>
      <div className="w-full flex justify-end">
        <div className=" h-10 w-100 rounded-xl  flex justify-between items-center px-2">
          <Search size={24} color="white" />
          <input type="search" placeholder="Search" className="w-[90%]  h-full  text-white" />
        </div>
      </div>
      <div className="w-full flex gap-y-20 justify-between flex-wrap">
        {posts.map((post) => (
          <BlogCard key={post.title} {...post} />
        ))}
      </div>
    </Container>
  );
};

export default Blogs;
