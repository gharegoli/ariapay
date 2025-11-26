import useFetcher from "hooks/useFetcher";
import CardLarge from "./CardLarge";
import CategoryNews from "./CategoryNews";
import LastNews from "./LastNews";
import useSWR from "swr";

function Main() {
  const { get } = useFetcher(false);
  const { data, isLoading } = useSWR("list/news?per_page=16", get);

  if (isLoading)
    return (
      <div>
        <div>
          <div className="w-full rounded-lg h-[300px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse mb-2">
            <div className="w-full h-full skeleton opacity-10 "></div>
          </div>
          <div className="w-3/4 rounded-lg h-[20px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse mb-2">
            <div className="w-full h-full skeleton opacity-10 "></div>
          </div>
          <div className="w-2/4 rounded-lg h-[15px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse mb-8">
            <div className="w-full h-full skeleton opacity-10 "></div>
          </div>
        </div>
        <div className="grid grid-cols-12 w-full gap-5">
          <div className="col-span-6 rounded-lg h-[200px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse">
            <div className="w-full h-full skeleton opacity-10 "></div>
          </div>
          <div className="col-span-6 rounded-lg h-[200px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse">
            <div className="w-full h-full skeleton opacity-10 "></div>
          </div>
          <div className="col-span-6 rounded-lg h-[200px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse">
            <div className="w-full h-full skeleton opacity-10 "></div>
          </div>
          <div className="col-span-6 rounded-lg h-[200px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse">
            <div className="w-full h-full skeleton opacity-10 "></div>
          </div>
          <div className="col-span-6 rounded-lg h-[200px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse">
            <div className="w-full h-full skeleton opacity-10 "></div>
          </div>
          <div className="col-span-6 rounded-lg h-[200px] bg-[#d4d4d4] dark:bg-[#192952] animate-pulse">
            <div className="w-full h-full skeleton opacity-10 "></div>
          </div>
        </div>
      </div>
    );

  return (
    <main>
      <CardLarge data={data?.posts[0]} />
      <LastNews data={data?.posts?.slice(1, 5)} />
      <CardLarge
        data={data?.posts[6]}
        title={
          <div className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-sm sm:text-[17px] font-pinar gap-[9px] center mb-4">
            <div className="w-[4px] h-[27px] bg-[#2860E6] rounded-[3px]"></div>
            اخبار
          </div>
        }
      />
      <LastNews showBtn={false} data={data?.posts?.slice(7, 9)} />
      <CategoryNews data={data?.posts?.slice(8)} />
    </main>
  );
}

export default Main;
