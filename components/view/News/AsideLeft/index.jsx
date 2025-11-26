import useFetcher from "hooks/useFetcher";
import TopSidebar from "../AsideRight/TopSidebar";
import LastComments from "./LastComments";
import ParagraphDay from "./ParagraphDay";
import useSWR from "swr";

function AsideLeft() {
  const { get } = useFetcher(false);
  const { data, isLoading } = useSWR("random/news?left", get);

  if (isLoading)
    return (
      <div>
        <div className="w-full rounded-lg h-[900px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse mb-8">
          <div className="w-full h-full skeleton opacity-10 "></div>
        </div>
      </div>
    );

  return (
    <>
      <TopSidebar data={data?.posts} />
      <LastComments />
      <TopSidebar showCard={false} data={data?.posts?.slice(4, 7)} />
      <ParagraphDay />
    </>
  );
}

export default AsideLeft;
