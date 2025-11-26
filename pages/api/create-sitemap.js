import fs from "fs";
import serverFetcher from "hooks/useFetcher/serverFetcher";
import path from "path";

const domain = "https://www.ariapay.me/";

export default async function sitemap(req, res) {
  const allSiteMaps = async () => {
    const data = await serverFetcher.get("sitemap");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <sitemapindex xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xsi:schemaLocation='http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd' xmlns='http://www.sitemaps.org/schemas/sitemap/0.9'>
      ${data?.data
        .map((e) => {
          return `
        <sitemap>
          <loc>${e?.loc}</loc>
          <lastmod>${new Date(e?.lastmod)?.toISOString()}</lastmod>
        </sitemap>`;
        })
        .join("")}
    </sitemapindex>`;

    const filePath = path.join(process.cwd(), "public", "sitemap_index.xml");
    fs.writeFile(filePath, xml, (err) => {
      if (err) {
        console.error("Error writing sitemap to file", err);
        return res
          .status(500)
          .json({ error: "Failed to write sitemap - all list" });
      }
    });
  };

  const newsSiteMap = async () => {
    const newsList = await serverFetcher.get("sitemap/?name=news");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xsi:schemaLocation='http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd' xmlns='http://www.sitemaps.org/schemas/sitemap/0.9'>
      ${newsList?.data
        .map((e) => {
          return `
        <url>
          <loc>${e?.loc}</loc>
          <lastmod>${new Date(e?.lastmod)?.toISOString()}</lastmod>
        </url>`;
        })
        .join("")}
    </urlset>`;

    const filePath = path.join(process.cwd(), "public", "news-sitemap.xml");
    fs.writeFile(filePath, xml, (err) => {
      if (err) {
        console.error("Error writing sitemap to file", err);
        return res
          .status(500)
          .json({ error: "Failed to write sitemap - news list" });
      }
    });
  };

  const trainingsSiteMap = async () => {
    const data = await serverFetcher.get("sitemap/?name=trainings");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xsi:schemaLocation='http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd' xmlns='http://www.sitemaps.org/schemas/sitemap/0.9'>
      ${data?.data
        .map((e) => {
          return `
        <url>
          <loc>${e?.loc}</loc>
          <lastmod>${new Date(e?.lastmod)?.toISOString()}</lastmod>
 
        </url>`;
        })
        .join("")}
    </urlset>`;

    const filePath = path.join(
      process.cwd(),
      "public",
      "trainings-sitemap.xml"
    );
    fs.writeFile(filePath, xml, (err) => {
      if (err) {
        console.error("Error writing sitemap to file", err);
        return res
          .status(500)
          .json({ error: "Failed to write sitemap - news list" });
      }
    });
  };

  const blogSiteMap = async () => {
    const blogList = await serverFetcher.get("sitemap/?name=blog");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xsi:schemaLocation='http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd' xmlns='http://www.sitemaps.org/schemas/sitemap/0.9'>
      ${blogList?.data
        .map((e) => {
          return `
        <url>
          <loc>${e?.loc}</loc>
          <lastmod>${new Date(e?.lastmod)?.toISOString()}</lastmod>
        </url>`;
        })
        .join("")}
    </urlset>`;

    const filePath = path.join(process.cwd(), "public", "blog-sitemap.xml");
    fs.writeFile(filePath, xml, (err) => {
      if (err) {
        console.error("Error writing sitemap to file", err);
        return res
          .status(500)
          .json({ error: "Failed to write sitemap - blog list" });
      }
    });
  };

  const pagesSiteMap = async () => {
    const pages = await serverFetcher.get("sitemap/?name=page");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xsi:schemaLocation='http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd' xmlns='http://www.sitemaps.org/schemas/sitemap/0.9'>
      ${pages?.data
        .map((e) => {
          return `
        <url>
          <loc>${e?.loc}</loc>
          <lastmod>${new Date(e?.lastmod)?.toISOString()}</lastmod>
        </url>`;
        })
        .join("")}

    </urlset>`;

    const filePath = path.join(process.cwd(), "public", "page-sitemap.xml");
    fs.writeFile(filePath, xml, (err) => {
      if (err) {
        console.error("Error writing sitemap to file", err);
        return res
          .status(500)
          .json({ error: "Failed to write sitemap - page list" });
      }
    });
  };

  // fs.writeFile(filePath, xml, (err) => {
  //   if (err) {
  //     console.error("Error writing sitemap to file", err);
  //     return res.status(500).json({ error: "Failed to write sitemap" });
  //   }
  // });

  // res.setHeader("Content-Type", "application/xml");

  await allSiteMaps();
  await newsSiteMap();
  await trainingsSiteMap();
  await blogSiteMap();
  await pagesSiteMap();

  return res.status(200).send("SITE MAP CREATED");
}
