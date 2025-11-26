import Header from "./header";
import Main from "./Main";
import useSWR from "swr";
import useFetcher from "hooks/useFetcher";
import dynamic from "next/dynamic";
const Comments = dynamic(() => import("./Main/Comments"));
const Sidebar = dynamic(() => import("./Sidebar"));
const Faqs = dynamic(() => import("components/common/FaqsAndComments/Faqs"), {
  ssr: false,
});
const LastBlogs = dynamic(() => import("components/common/Sliders/LastBlogs"), {
  ssr: false,
});

function SingleBlogPage({ data, sidebar }) {
  const { get } = useFetcher();
  const faqsSWR = useSWR(`faq/${data?.id}`, get);

  return (
    <>
      <Header data={data} />
      <main className="container grid grid-cols-12 mt-4 sm:mt-8 gap-x-1 gap-y-6">
        <article className="col-span-12 lg:col-span-8 xl:col-span-9 lg:pl-6 xl:pl-16">
          <Main data={data} />
          <Comments post_id={data?.id} />
        </article>
        <aside className="col-span-12 lg:col-span-4 xl:col-span-3 h-fit sticky top-[-1050px]">
          <Sidebar sidebar={sidebar} />
        </aside>
      </main>
      <section className="container mt-10 fade-in">
        <Faqs large={true} list={faqsSWR?.data} />
      </section>
      <LastBlogs title="مقالات مرتبط" />
    </>
  );
}

export default SingleBlogPage;
