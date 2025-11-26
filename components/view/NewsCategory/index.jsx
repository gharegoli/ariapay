import Main from "./Main";
import Sidebar from "./Sidebar";

function BlogCategoryList({ data, type = "blog", title = "لیست بلاگ" }) {
  console.log("data=>", data);

  return (
    <div className="flex items-start gap-10 container mt-6">
      <main className="w-full">
        <Main data={data} type={type} title={title} />
      </main>
      <aside className="fade-in w-[315px] min-w-[315px] hidden lg:block h-fit sticky top-[130px]">
        <Sidebar />
      </aside>
    </div>
  );
}

export default BlogCategoryList;
