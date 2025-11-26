import Main from "./Main";
import Sidebar from "./Sidebar";

function NewsCategoryPage({ data }) {
  console.log("data=>", data);

  return (
    <div className="flex items-start gap-10 container mt-6">
      <main className="w-full">
        <Main data={data} />
      </main>
      <aside className="fade-in w-[315px] min-w-[315px] hidden lg:block h-fit sticky top-[130px]">
        <Sidebar />
      </aside>
    </div>
  );
}

export default NewsCategoryPage;
