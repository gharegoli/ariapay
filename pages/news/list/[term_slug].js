import Breadcrumb from "components/common/Breadcrumb";
import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import NewsCategoryPage from "components/view/NewsCategory";
import serverFetcher from "hooks/useFetcher/serverFetcher";
import { useRouter } from "next/router";

function NewsCategory({ pageData }) {
  const { query } = useRouter();

  return (
    <MainLayout>
      <Breadcrumb
        list={[
          {
            text: "اخبار آریاپی",
            href: "/news",
          },
          {
            text: "لیست اخبار",
            href: "#",
          },
        ]}
      />
      <NewsCategoryPage data={pageData?.data} type="news" title="لیست اخبار" />
      <SeoComponent pathAddress={`news/list/${query?.term_slug}`} />
    </MainLayout>
  );
}

export default NewsCategory;

export const getServerSideProps = async ({ params }) => {
  const pageData = await serverFetcher.get(
    `list/news?term_slug=${params?.term_slug}&term_taxonomy=category-news`
  );

  if (!pageData?.data)
    return {
      redirect: {
        permanent: false,
        destination: "/404",
      },
    };

  return {
    props: {
      pageData,
    },
  };
};
