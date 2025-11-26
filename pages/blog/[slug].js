import Breadcrumb from "components/common/Breadcrumb";
import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import SingleBlogPage from "components/view/SingleBlog";
import { pageTypesRoutes } from "configs";
import serverFetcher from "hooks/useFetcher/serverFetcher";
import Head from "next/head";
import { useRouter } from "next/router";

function SingleBlog({ pageData, seoPage, sidebar }) {
  console.log("pageData=>", pageData);
  const { query } = useRouter();

  return (
    <MainLayout>
      <Breadcrumb
        list={[
          {
            text: "بلاگ آریاپی",
            href: "/blog",
          },
          {
            text: pageData?.data?.title,
            href: "#",
          },
        ]}
      />
      <SingleBlogPage data={pageData?.data} sidebar={sidebar} />
      <SeoComponent
        seoPage={seoPage}
        noFollow={false}
        pathAddress={`blog/${query?.slug}`}
      />
    </MainLayout>
  );
}

export default SingleBlog;

export const getStaticPaths = async () => {
  const list = await serverFetcher.get("list/blog?per_page=10");

  const paths = list?.data?.posts.map((post) => {
    const link = post?.link;
    const slug = link.split("/").filter(Boolean).pop();

    const path = slug.endsWith("/") ? slug.slice(0, -1) : slug;

    return {
      params: {
        slug: path,
      },
    };
  });

  return {
    paths,
    fallback: "blocking",
  };
};

export const getStaticProps = async ({ params }) => {
  try {
    const pageData = await serverFetcher.get(`page/blog/${params?.slug}`);

    if (!pageData?.data || pageData?.data?.type !== "blog") {
      return {
        redirect: {
          permanent: true,
          destination: "/404",
        },
      };
    }

    return {
      props: {
        pageData,
        seoPage: await serverFetcher.get(`seo/${pageData?.data?.id}`),
        sidebar: {
          services: await serverFetcher.get("theme-options/service"),
          posts: await serverFetcher.get("random/blog"),
        },
      },
      revalidate: 500,
    };
  } catch (err) {
    return {
      props: {
        pageData,
        seoPage: await serverFetcher.get(`seo/${pageData?.data?.id}`),
        sidebar: {
          services: await serverFetcher.get("theme-options/service"),
          posts: await serverFetcher.get("random/blog"),
        },
      },
      revalidate: 500,
    };
  }
};
