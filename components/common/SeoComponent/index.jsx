import Head from "next/head";

const SeoComponent = ({ seoPage, noFollow = false, pathAddress = false }) => {
  console.log("seoPage,", seoPage);

  return (
    <>
      <Head>
        {seoPage?.data?.meta_title && (
          <>
            <title>{seoPage?.data?.meta_title}</title>
            <meta
              key="og:title"
              property="og:title"
              content={seoPage?.data?.meta_title}
            />
            <meta property="og:image:alt" content={seoPage?.data?.meta_title} />
            <meta name="twitter:title" content={seoPage?.data?.meta_title} />
          </>
        )}
        {seoPage?.data?.meta_description && (
          <>
            <meta
              key="description"
              name="description"
              content={seoPage?.data?.meta_description}
            />{" "}
            <meta
              key="og:description"
              property="og:description"
              content={seoPage?.data?.meta_description}
            />
            <meta
              name="twitter:description"
              content={seoPage?.data?.meta_description}
            />
          </>
        )}
        {seoPage?.data?.focus_keyword && (
          <>
            <meta
              key="keywords"
              property="keywords"
              content={seoPage?.data?.focus_keyword}
            />
          </>
        )}
        {seoPage?.data?.thumbnail && (
          <>
            <meta property="og:image" content={seoPage?.data?.thumbnail} />
            <meta
              property="og:image:secure_url"
              content={seoPage?.data?.thumbnail}
            />
            <meta name="twitter:image" content={seoPage?.data?.thumbnail} />
          </>
        )}
        {noFollow && <meta name="robots" content="noindex, nofollow" />}
        {!noFollow && <meta name="robots" content="index, follow" />}
        {pathAddress !== false && (
          <link
            rel="canonical"
            href={`https://www.ariapay.me/${pathAddress}${
              pathAddress === "" ? "" : "/"
            }`}
          />
        )}
      </Head>
      {seoPage?.data?.tag_html ? (
        <div
          key="tagHtml"
          id="tagHtml"
          dangerouslySetInnerHTML={{ __html: seoPage?.data?.tag_html }}
        />
      ) : null}
    </>
  );
};

export default SeoComponent;
