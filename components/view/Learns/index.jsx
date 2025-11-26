import CategoryLearns from "./CategoryLearns";
import Header from "./Header";
import useSWR from "swr";
import useFetcher from "hooks/useFetcher";
import dynamic from "next/dynamic";
const LearnByCategory = dynamic(() => import("./LearnByCategory"), {
  ssr: false,
});
const BannerGPT = dynamic(() => import("components/common/Banners/BannerGPT"), {
  ssr: false,
});
const SliderLearns = dynamic(() => import("./SliderLearns"), { ssr: false });

function LearnsPage() {
  const { get } = useFetcher();
  const swrCategory = useSWR("categories/category-trainings", get);

  return (
    <>
      <Header />
      <CategoryLearns categoryList={swrCategory?.data} />
      <div>
        <LearnByCategory categoryList={swrCategory?.data} />
        {swrCategory?.data && <SliderLearns cat={swrCategory?.data[0]} />}
      </div>
      <div>
        <BannerGPT />
        {swrCategory?.data && (
          <>
            <SliderLearns cat={swrCategory?.data[1]} />
            <SliderLearns cat={swrCategory?.data[2]} />
          </>
        )}
      </div>
    </>
  );
}

export default LearnsPage;
