// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.joyoussorrow.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.joyoussorrow.com/","title_tag":"Grief Support Barrie & Healing from Loss | Joyous Sorrow","meta_description":"Compassionate grief recovery and emotional healing in Barrie and online across Canada using The Grief Recovery Method to help you navigate loss with support and hope."},{"page_url":"https://www.joyoussorrow.com/about","title_tag":"Compassionate Grief Recovery & Counseling | Joyous Sorrow","meta_description":"Learn how Zena at Joyous Sorrow offers compassionate grief counseling in Ontario and emotional healing in Barrie using The Grief Recovery Method to support your loss."},{"page_url":"https://www.joyoussorrow.com/partners","title_tag":"Healing from Loss & Wellness Partners | Joyous Sorrow","meta_description":"Explore holistic wellness and grief support partners in Barrie who support emotional healing and compassionate grief recovery alongside The Grief Recovery Method programs."},{"page_url":"https://www.joyoussorrow.com/programs","title_tag":"The Grief Recovery Method Programs | Joyous Sorrow","meta_description":"Grief and loss workshops in Barrie and online across Canada. Group, 1-on-1, and pet loss programs using The Grief Recovery Method for compassionate grief recovery support."},{"page_url":"https://www.joyoussorrow.com/myths-about-grief","title_tag":"Navigating Loss & Myths of Grief Support | Joyous Sorrow","meta_description":"Discover common myths about grief and how compassionate grief recovery and The Grief Recovery Method can support emotional healing and navigating loss in a healthier way."},{"page_url":"https://www.joyoussorrow.com/faq","title_tag":"Grief Counseling Ontario FAQ | Joyous Sorrow","meta_description":"Find answers about grief counseling in Ontario, The Grief Recovery Method programs, emotional healing in Barrie, and how compassionate grief support sessions work."},{"page_url":"https://www.joyoussorrow.com/blog","title_tag":"Online Grief Support Canada Blog | Joyous Sorrow","meta_description":"Read articles on healing from loss, navigating grief, emotional healing, and online grief support across Canada, featuring insights from The Grief Recovery Method."},{"page_url":"https://www.joyoussorrow.com/contact","title_tag":"Grief Support Barrie Contact | Joyous Sorrow","meta_description":"Contact Joyous Sorrow for compassionate grief recovery, grief counseling in Ontario, and online grief support across Canada. Begin your emotional healing journey today."},{"page_url":"https://www.joyoussorrow.com/e-book","title_tag":"Free Grief Recovery Method Ebook | Joyous Sorrow","meta_description":"Download a free grief support ebook with 61 tips for healing from loss, navigating grief, and offering compassionate grief recovery guidance using The Grief Recovery Method."}],"keywords":["grief support barrie","compassionate grief recovery","healing from loss","grief counseling ontario","emotional healing barrie","the grief recovery method","navigating loss","bereavement coaching barrie","online grief support canada","grief and loss workshops"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.joyoussorrow.com/#localbusiness",
  "name": "Joyous Sorrow Grief Recovery",
  "url": "https://www.joyoussorrow.com/",
  "description": "Joyous Sorrow Grief Recovery offers compassionate, evidence-based grief recovery support and coaching in Barrie, Ontario and online across Canada using The Grief Recovery Method\u00ae. Services support individuals navigating loss, bereavement, life transitions, and emotional healing through structured group and one-on-one grief recovery programs.",
  "image": "https://static.wixstatic.com/media/85c5f3_ec6a95e563ee446f8e63f83469ec16c6%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/85c5f3_ec6a95e563ee446f8e63f83469ec16c6%7Emv2.png",
  "logo": "https://static.wixstatic.com/media/85c5f3_ec6a95e563ee446f8e63f83469ec16c6%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/85c5f3_ec6a95e563ee446f8e63f83469ec16c6%7Emv2.png",
  "telephone": "+1-416-909-0100",
  "email": "mailto:zena@joyoussorrow.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Barrie",
    "addressRegion": "ON",
    "addressCountry": "CA"
  },
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "Ontario"
    },
    {
      "@type": "Country",
      "name": "Canada"
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "Zena Walsh Pearlson",
    "description": "Certified Advanced Grief Recovery Specialist and grief coach offering compassionate grief support and coaching for individuals navigating loss, bereavement, life transitions, and emotional healing in Barrie, Ontario and online across Canada.",
    "image": "https://static.wixstatic.com/media/85c5f3_5b38c2e9e19d45c2bc0bc1608cd7178e~mv2.jpg/v1/fill/w_395,h_590,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Head%20Shot%20(2)_JPG%20new%20_JPG.jpg",
    "url": "https://www.joyoussorrow.com/about"
  },
  "sameAs": [],
  "serviceArea": [
    {
      "@type": "AdministrativeArea",
      "name": "Ontario"
    },
    {
      "@type": "Country",
      "name": "Canada"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Grief Recovery Programs",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "8-Week Grief Recovery Method\u00ae Support Group Program",
        "description": "A heart-centred, evidence-based 8-week group program using The Grief Recovery Method\u00ae. Provides a safe, compassionate, and non-judgmental environment to work through one painful loss, learn tools for healing, and connect with others who are grieving."
      },
      {
        "@type": "Offer",
        "name": "7-Week Grief Recovery Method\u00ae 1-on-1 Program (Online or In Person)",
        "description": "A 7-week one-on-one, action-based grief recovery program guided by an Advanced Grief Recovery Method Specialist. Offered in person or online, this program provides personalized support to process emotionally unfinished business and move toward healing."
      },
      {
        "@type": "Offer",
        "name": "6-Week Grief Recovery Method\u00ae Pet Loss Program",
        "description": "A 6-week program focused on healing after the death of a beloved pet. Offered 1-on-1 online, in person, or in a group setting, it provides tools to move through and beyond the heartbreak and emotional pain of pet loss."
      }
    ]
  },
  "hasPart": {
    "@type": "FAQPage",
    "@id": "https://www.joyoussorrow.com/faq#faqpage",
    "name": "Grief Recovery FAQ",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the Grief Recovery Method\u00ae program?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It\u2019s a once-a-week face-to-face meeting that gives you the tools, space, and support to work through and release the pain of a major life loss. The program lasts seven to twelve weeks, depending on the size of your program (one-on-one vs. group). One-on-ones usually last seven weeks and group programs usually last eight to twelve weeks."
        }
      },
      {
        "@type": "Question",
        "name": "How is the Grief Recovery Method\u00ae different from traditional therapy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Grief Recovery Method\u00ae offers a structured, step-by-step approach to healing from loss. Unlike traditional therapy, it focuses specifically on grief and loss, and provides a clear framework within a set timeframe, empowering you to take actionable steps toward recovery."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to attend every session?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, attending every session is crucial for your healing journey. Missing a one-on-one session will require rescheduling, possibly with a fee. For group sessions, missing after the first two weeks will mean joining a future group to complete the program."
        }
      },
      {
        "@type": "Question",
        "name": "What\u2019s the difference between group and one-on-one programs?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In a one-on-one program, you\u2019ll receive personalized support and hear my story directly. Group programs, on the other hand, offer the added benefit of connecting with others who share their stories, creating a sense of community and shared healing."
        }
      },
      {
        "@type": "Question",
        "name": "What can I expect from our time together?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "During each session, you\u2019ll be welcomed into a confidential, non-judgmental space where you\u2019ll be expected to share the truth of your story as it happened to you. You\u2019ll also be expected to complete weekly reading and homework assignments. From me, you can expect open ears and an open heart ready to receive your story. I\u2019m also available to answer logistical questions about the program."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
