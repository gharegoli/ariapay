import Breadcrumb from "components/common/Breadcrumb";
import NewsTop from "./NewsTop";
import Main from "./Main";
import dynamic from "next/dynamic";
const AsideRight = dynamic(() => import("./AsideRight"), { ssr: false });
const AsideLeft = dynamic(() => import("./AsideLeft"), { ssr: false });
/////
function NewsPage({ topNews, categoryList }) {
  console.log("categoryList-=>>", categoryList);

  return (
    <>
      <NewsTop topNews={topNews} />
      <div className="-mt-1.5">
        <Breadcrumb
          list={[
            {
              text: "اخبار آریاپی",
              href: "#",
            },
          ]}
        />
      </div>
      <main className="grid grid-cols-12 container mt-6 gap-[22px]">
        <aside className="col-span-4 xl:col-span-3 hidden 2md:block h-fit sticky top-36">
          <AsideRight categoryList={categoryList} />
        </aside>
        <article className="col-span-12 2md:col-span-8 xl:col-span-6">
          <Main />
        </article>
        <aside className="col-span-3 hidden xl:block h-fit sticky top-36">
          <AsideLeft />
        </aside>
      </main>
    </>
  );
}

export default NewsPage;
