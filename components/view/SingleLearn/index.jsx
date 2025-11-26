import Breadcrumb from "components/common/Breadcrumb";
import Main from "./Main";
import Sidebar from "./Sidebar";
import Comments from "../SingleBlog/Main/Comments";
import SliderLearns from "../Learns/SliderLearns";

function SingleLearnPage({ data }) {
  return (
    <>
      <Breadcrumb
        list={[
          {
            text: "مقالات و آموزش",
            href: "/trainings",
          },
          {
            text: data?.title,
            href: "#",
          },
        ]}
      />
      <div className="flex items-start justify-between gap-4 xl:gap-8 container mt-6 flex-col 2md:flex-row">
        <main className="w-full">
          <Main data={data} />
        </main>
        <aside className="w-full 2md:w-[280px] min-w-full 2md:min-w-[280px] h-fit sticky top-[-300px]">
          <Sidebar learn_id={data?.id} />
        </aside>
      </div>
      <div className="flex items-start justify-between gap-4 xl:gap-8 container mt-6 flex-col 2md:flex-row">
        <div className="w-full">
          <Comments post_id={data?.id} />
        </div>
        <div className="w-[280px] min-w-[280px]"></div>
      </div>

      <SliderLearns
        title="آموزش های مرتبط"
        url={`related/trainings/${data?.id}`}
      />
    </>
  );
}

export default SingleLearnPage;
