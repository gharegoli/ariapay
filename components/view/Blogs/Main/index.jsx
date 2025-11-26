import BannerLatary from "./BannerLatary";
import CategoryList from "./CategoryList";
import LastEducation from "./LastEducation";
import ListBlogs from "./ListBlogs";

function Main({ categoryList }) {
  return (
    <main className="grid grid-cols-12 container mt-4 sm:mt-8 gap-y-7 gap-x-4 lg:gap-x-7 fade-in">
      <article className="col-span-12 2md:col-span-8 lg:col-span-7">
        <ListBlogs />
      </article>
      <aside className="col-span-12 2md:col-span-4 lg:col-span-5">
        <CategoryList categoryList={categoryList} />
        <LastEducation url="list/trainings?per_page=2" />
        <LastEducation
          url="list/news?per_page=2"
          title="آخرین خبر ها"
          mt="mt-10"
        />
        <BannerLatary />
      </aside>
    </main>
  );
}

export default Main;
