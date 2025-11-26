import useSWR from "swr";
import LastNewsSlider from "./LastNewsSlider";
import SocialSection from "./SocialSection";
import TopSidebar from "./TopSidebar";
import useFetcher from "hooks/useFetcher";

function AsideRight({ categoryList }) {
  const { get } = useFetcher(false);
  const { data, isLoading } = useSWR(
    categoryList?.length ? `random/news` : null,
    get
  );

  if (isLoading)
    return (
      <div>
        <div className="w-full rounded-lg h-[300px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse mb-4">
          <div className="w-full h-full skeleton opacity-10 "></div>
        </div>
        <div className="w-full rounded-lg h-[300px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse mb-8">
          <div className="w-full h-full skeleton opacity-10 "></div>
        </div>
      </div>
    );

  return (
    <>
      <TopSidebar data={data?.posts} />
      <SocialSection />
      <LastNewsSlider data={data?.posts?.slice(4, 7)} />
    </>
  );
}

export default AsideRight;
