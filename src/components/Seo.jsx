import { useEffect } from "react";
import { siteMetadata } from "#constants";

const ensureAbsoluteUrl = (path) => {
  if (!path) {
    return "";
  }

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const baseUrl =
    import.meta.env.VITE_SITE_URL ||
    (typeof window !== "undefined" ? window.location.origin : "");

  if (!baseUrl) {
    return path;
  }

  return new URL(path, baseUrl).toString();
};

const upsertMetaTag = (selector, attributes) => {
  const existingTag = document.head.querySelector(selector);
  const tag = existingTag ?? document.createElement("meta");

  Object.entries(attributes).forEach(([key, value]) => {
    tag.setAttribute(key, value);
  });

  if (!existingTag) {
    document.head.appendChild(tag);
  }
};

const upsertLinkTag = (selector, attributes) => {
  const existingTag = document.head.querySelector(selector);
  const tag = existingTag ?? document.createElement("link");

  Object.entries(attributes).forEach(([key, value]) => {
    tag.setAttribute(key, value);
  });

  if (!existingTag) {
    document.head.appendChild(tag);
  }
};

const upsertStructuredData = (data) => {
  const existingTag = document.getElementById("structured-data");

  if (!data) {
    existingTag?.remove();
    return;
  }

  const tag = existingTag ?? document.createElement("script");

  tag.id = "structured-data";
  tag.type = "application/ld+json";
  tag.textContent = JSON.stringify(data);

  if (!existingTag) {
    document.head.appendChild(tag);
  }
};

const Seo = ({
  title = siteMetadata.title,
  description = siteMetadata.description,
  keywords = siteMetadata.keywords,
  image = siteMetadata.image,
  type = siteMetadata.type,
  locale = siteMetadata.locale,
  twitterHandle = siteMetadata.twitterHandle,
  noindex = false,
  structuredData,
}) => {
  useEffect(() => {
    const siteTitle = title.includes("JohnPeter Maduka") ? title : `${title} | JohnPeter Maduka`;
    const canonicalUrl = ensureAbsoluteUrl(window.location.href);
    const imageUrl = ensureAbsoluteUrl(image);

    document.title = siteTitle;

    upsertMetaTag('meta[name="description"]', {
      name: "description",
      content: description,
    });
    upsertMetaTag('meta[name="keywords"]', {
      name: "keywords",
      content: keywords,
    });
    upsertMetaTag('meta[name="author"]', {
      name: "author",
      content: siteMetadata.author,
    });
    upsertMetaTag('meta[name="robots"]', {
      name: "robots",
      content: noindex ? "noindex, nofollow" : "index, follow",
    });
    upsertMetaTag('meta[name="theme-color"]', {
      name: "theme-color",
      content: siteMetadata.themeColor,
    });
    upsertMetaTag('meta[property="og:title"]', {
      property: "og:title",
      content: siteTitle,
    });
    upsertMetaTag('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    });
    upsertMetaTag('meta[property="og:type"]', {
      property: "og:type",
      content: type,
    });
    upsertMetaTag('meta[property="og:locale"]', {
      property: "og:locale",
      content: locale,
    });
    upsertMetaTag('meta[property="og:site_name"]', {
      property: "og:site_name",
      content: siteMetadata.siteName,
    });
    upsertMetaTag('meta[property="og:url"]', {
      property: "og:url",
      content: canonicalUrl,
    });
    upsertMetaTag('meta[property="og:image"]', {
      property: "og:image",
      content: imageUrl,
    });
    upsertMetaTag('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    upsertMetaTag('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: siteTitle,
    });
    upsertMetaTag('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description,
    });
    upsertMetaTag('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: imageUrl,
    });
    upsertMetaTag('meta[name="twitter:site"]', {
      name: "twitter:site",
      content: twitterHandle,
    });
    upsertLinkTag('link[rel="canonical"]', {
      rel: "canonical",
      href: canonicalUrl,
    });

    upsertStructuredData(
      structuredData ?? {
        "@context": "https://schema.org",
        "@type": "Person",
        name: siteMetadata.author,
        url: canonicalUrl,
        image: imageUrl,
        jobTitle: "Full-Stack Developer",
        sameAs: [
          "https://github.com/MadukaJP",
          "https://linkedin.com/in/johnpeter-maduka-b3b238351",
          "https://x.com/MadukaJohnpeter",
        ],
      },
    );
  }, [description, image, keywords, locale, noindex, structuredData, title, twitterHandle, type]);

  return null;
};

export default Seo;
