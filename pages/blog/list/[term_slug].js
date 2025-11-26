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
            text: "مقالات آریاپی",
            href: "/blog",
          },
          {
            text: "لیست مقالات",
            href: "#",
          },
        ]}
      />
      <NewsCategoryPage data={pageData?.data} />
      <SeoComponent pathAddress={`blog/list/${query?.term_slug}`} />
    </MainLayout>
  );
}

export default NewsCategory;

export const getServerSideProps = async ({ params }) => {
  const pageData = await serverFetcher.get(
    `list/blog?term_slug=${params?.term_slug}&term_taxonomy=category-blog`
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
