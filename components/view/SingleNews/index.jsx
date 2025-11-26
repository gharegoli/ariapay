import Image from "next/image";
import LastNewsSlider from "../News/AsideRight/LastNewsSlider";
import Header from "./Header";
import Comments from "../SingleBlog/Main/Comments";
import useFetcher from "hooks/useFetcher";
import useSWR from "swr";
import Sidebar from "../NewsCategory/Sidebar";
import LastBlogs from "components/common/Sliders/LastBlogs";
import Link from "next/link";
import { getLastSlug } from "components/common/Sliders/LastBlogs/Card";

function SingleNewsPage({ data }) {
  const { get } = useFetcher();
  const lastNews = useSWR("list/news?per_page=3", get);

  return (
    <>
      <Header data={data} />
      <div className="flex items-start gap-8 container mt-5 sm:mt-[27px]">
        <article className="w-full">
          <div className="relative fade-in mb-4">
            <Image
              src={data?.featured_image?.full}
              alt={data?.title}
              width={300}
              height={200}
              layout="responsive"
              className="rounded-[7px] sm:rounded-[10px]"
              loading="eager"
            />
            {data?.categories?.length ? (
              <Link
                href={
                  "/" +
                  data?.type +
                  "/list/" +
                  getLastSlug(data?.categories[0]?.link)
                }
                className="absolute top-4 sm:top-6 right-4 sm:right-4 text-xs sm:text-[18px] text-[#fff] bg-[#1955E5] rounded-[9px] px-[11px] py-[11px] font-semibold"
              >
                {data?.categories[0]?.name}
              </Link>
            ) : null}
          </div>
          <div
            className="mainBlog "
            dangerouslySetInnerHTML={{ __html: data?.content }}
          />

          <Comments post_id={data?.id} />
        </article>
        <aside className="fade-in w-[315px] h-fit sticky top-36 hidden lg:block">
          <Sidebar />
        </aside>
      </div>
      <LastBlogs />
    </>
  );
}

export default SingleNewsPage;
