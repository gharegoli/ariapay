import LastNewsSlider from "components/view/News/AsideRight/LastNewsSlider";
import TopSidebar from "components/view/News/AsideRight/TopSidebar";
import useFetcher from "hooks/useFetcher";
import useSWR from "swr";

function Sidebar() {
  const { get } = useFetcher(false);
  const { data, isLoading } = useSWR("random/news", get);

  if (isLoading)
    return (
      <div>
        <div className="w-full rounded-lg h-[300px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse mb-4">
          <div className="w-full h-full skeleton opacity-10 "></div>
        </div>
        <div className="w-full rounded-lg h-[400px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse mb-8">
          <div className="w-full h-full skeleton opacity-10 "></div>
        </div>
      </div>
    );

  return (
    <>
      <LastNewsSlider
        showBtnAll={false}
        showCategory={true}
        data={data?.posts?.slice(0, 3)}
      />
      <div className="mt-5">
        <TopSidebar data={data?.posts?.slice(4, 7)} />
      </div>
    </>
  );
}

export default Sidebar;
