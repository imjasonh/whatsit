// Each check has: name, category, detect({ resources, dom })
// detect returns a string (detail) if detected, or truthy if detected with no detail.
// `resources` is an array of PerformanceResourceTiming entries.
// `dom` has: { generator, html, documentElement }
//
// Guidelines for return values:
// - Return a useful detail: matched hostname, version, DOM evidence
// - Do NOT return the technology name itself — it's already shown
// - Return `true` if detected but no useful detail to show

(() => {
  function urlHost(url) {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  }

  const checks = [
    // --- Frameworks ---

    {
      name: "React",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector("[data-reactroot]"))
          return "data-reactroot";
        if (dom.documentElement.querySelector("[data-reactid]"))
          return "data-reactid";
      },
    },
    {
      name: "Next.js",
      category: "Framework",
      detect({ dom }) {
        const d = dom.documentElement.querySelector("script#__NEXT_DATA__");
        if (d) {
          try {
            const data = JSON.parse(d.textContent);
            if (data.buildId) return "build " + data.buildId.slice(0, 8);
          } catch {}
          return "__NEXT_DATA__";
        }
        if (dom.documentElement.querySelector("#__next")) return "#__next";
      },
    },
    {
      name: "Nuxt",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector("#__nuxt")) return "#__nuxt";
        if (dom.documentElement.querySelector("#__NUXT_DATA__"))
          return "__NUXT_DATA__";
      },
    },
    {
      name: "Vue.js",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector("[data-v-]"))
          return "scoped style attrs";
        const el = dom.documentElement.querySelector("[id]");
        if (el && el.__vue__) return "__vue__ instance";
      },
    },
    {
      name: "Angular",
      category: "Framework",
      detect({ dom }) {
        const el = dom.documentElement.querySelector("[ng-version]");
        if (el) return "v" + el.getAttribute("ng-version");
        if (dom.documentElement.querySelector("[ng-app]")) return "AngularJS";
      },
    },
    {
      name: "Svelte",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector('[class*="svelte-"]'))
          return "scoped classes";
      },
    },
    {
      name: "SvelteKit",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector("[data-sveltekit-]"))
          return "data-sveltekit attrs";
        if (dom.documentElement.querySelector("#svelte")) return "#svelte";
      },
    },
    {
      name: "Gatsby",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector("#___gatsby"))
          return "#___gatsby";
      },
    },
    {
      name: "Remix",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("__remix"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Astro",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector('[class*="astro-"]'))
          return "scoped classes";
        if (dom.documentElement.querySelector("[data-astro-]"))
          return "data-astro attrs";
      },
    },
    {
      name: "jQuery",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /jquery[.\-/]/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "htmx",
      category: "Framework",
      detect({ dom, resources }) {
        if (
          dom.documentElement.querySelector("[hx-get],[hx-post],[hx-trigger]")
        )
          return "hx-* attrs";
        const m = resources.find((r) => /htmx/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Alpine.js",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector("[x-data]"))
          return "x-data attrs";
      },
    },
    {
      name: "Ember.js",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector("[id^='ember']"))
          return "ember-* IDs";
        if (dom.documentElement.querySelector(".ember-view"))
          return ".ember-view";
      },
    },
    {
      name: "Backbone.js",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /backbone/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Preact",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /preact/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Stimulus",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector("[data-controller]"))
          return "data-controller attrs";
      },
    },
    {
      name: "Turbo",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector("turbo-frame, turbo-stream"))
          return "turbo elements";
        if (dom.documentElement.querySelector("[data-turbo]"))
          return "data-turbo attrs";
      },
    },
    {
      name: "Lit",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) =>
          /lit-html|lit-element|\/lit\//.test(r.name),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Solid.js",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /solid-js/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Qwik",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector("[q\\:container]"))
          return "q:container";
      },
    },
    {
      name: "Knockout.js",
      category: "Framework",
      detect({ dom }) {
        if (dom.documentElement.querySelector("[data-bind]"))
          return "data-bind attrs";
      },
    },
    {
      name: "Mithril",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /mithril/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Underscore.js",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /underscore/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Lodash",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /lodash/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "D3.js",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find(
          (r) => /d3\./.test(r.name) || r.name.includes("d3js.org"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Three.js",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find(
          (r) => /three\./.test(r.name) || r.name.includes("threejs.org"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Chart.js",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /chart\.js|chartjs/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Highcharts",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /highcharts/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "GSAP",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /gsap|greensock/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Moment.js",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /moment\.js|momentjs/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Socket.IO",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /socket\.io/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "RxJS",
      category: "Framework",
      detect({ resources }) {
        const m = resources.find((r) => /rxjs/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },

    // --- Build Tools ---

    {
      name: "Webpack",
      category: "Build Tool",
      detect({ dom }) {
        if (
          dom.html.includes("webpackJsonp") ||
          dom.html.includes("__webpack_require__")
        )
          return true;
      },
    },
    {
      name: "Vite",
      category: "Build Tool",
      detect({ dom, resources }) {
        if (
          dom.documentElement.querySelector(
            'script[type="module"][src*="/@vite"]',
          )
        )
          return "dev server";
        const m = resources.find((r) => r.name.includes("/@vite/"));
        if (m) return "dev server";
      },
    },
    {
      name: "Parcel",
      category: "Build Tool",
      detect({ resources }) {
        const m = resources.find((r) => /parcel/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "RequireJS",
      category: "Build Tool",
      detect({ dom }) {
        if (dom.documentElement.querySelector("script[data-main]"))
          return "data-main attr";
      },
    },
    {
      name: "SystemJS",
      category: "Build Tool",
      detect({ resources }) {
        const m = resources.find((r) => /system\.js|systemjs/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },

    // --- CMS ---

    {
      name: "WordPress",
      category: "CMS",
      detect({ dom, resources }) {
        if (dom.generator && /wordpress/i.test(dom.generator))
          return dom.generator;
        const m = resources.find(
          (r) =>
            r.name.includes("/wp-content/") || r.name.includes("/wp-includes/"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Shopify",
      category: "CMS",
      detect({ dom, resources }) {
        if (resources.some((r) => r.name.includes("cdn.shopify.com")))
          return "cdn.shopify.com";
        if (dom.generator && /shopify/i.test(dom.generator))
          return dom.generator;
      },
    },
    {
      name: "Squarespace",
      category: "CMS",
      detect({ dom }) {
        if (dom.generator && /squarespace/i.test(dom.generator))
          return dom.generator;
      },
    },
    {
      name: "Wix",
      category: "CMS",
      detect({ dom, resources }) {
        if (dom.generator && /wix/i.test(dom.generator)) return dom.generator;
        const m = resources.find(
          (r) =>
            r.name.includes("static.wixstatic.com") ||
            r.name.includes("parastorage.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Ghost",
      category: "CMS",
      detect({ dom }) {
        if (dom.generator && /ghost/i.test(dom.generator)) return dom.generator;
      },
    },
    {
      name: "Hugo",
      category: "CMS",
      detect({ dom }) {
        if (dom.generator && /hugo/i.test(dom.generator)) return dom.generator;
      },
    },
    {
      name: "Jekyll",
      category: "CMS",
      detect({ dom }) {
        if (dom.generator && /jekyll/i.test(dom.generator))
          return dom.generator;
      },
    },
    {
      name: "Drupal",
      category: "CMS",
      detect({ dom, resources }) {
        if (dom.generator && /drupal/i.test(dom.generator))
          return dom.generator;
        const m = resources.find((r) =>
          r.name.includes("/sites/default/files/"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Webflow",
      category: "CMS",
      detect({ dom, resources }) {
        if (dom.generator && /webflow/i.test(dom.generator))
          return dom.generator;
        const m = resources.find((r) =>
          r.name.includes("assets.website-files.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Joomla",
      category: "CMS",
      detect({ dom, resources }) {
        if (dom.generator && /joomla/i.test(dom.generator))
          return dom.generator;
        const m = resources.find((r) => r.name.includes("/media/jui/"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Magento",
      category: "CMS",
      detect({ dom, resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("/static/frontend/Magento") ||
            r.name.includes("mage/cookies"),
        );
        if (m) return urlHost(m.name);
        if (dom.html.includes("Mage.Cookies")) return true;
      },
    },
    {
      name: "PrestaShop",
      category: "CMS",
      detect({ dom }) {
        if (dom.generator && /prestashop/i.test(dom.generator))
          return dom.generator;
      },
    },
    {
      name: "Contentful",
      category: "CMS",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("contentful.com") ||
            r.name.includes("ctfassets.net"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Sanity",
      category: "CMS",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("sanity.io") || r.name.includes("cdn.sanity.io"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Strapi",
      category: "CMS",
      detect({ resources }) {
        const m = resources.find(
          (r) => r.name.includes("/uploads/") && r.name.includes("strapi"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Prismic",
      category: "CMS",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("prismic.io") || r.name.includes("prismicio.net"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Craft CMS",
      category: "CMS",
      detect({ dom }) {
        if (dom.generator && /craft/i.test(dom.generator)) return dom.generator;
      },
    },
    {
      name: "HubSpot CMS",
      category: "CMS",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("hs-scripts.com") || r.name.includes("hubspot.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Blogger",
      category: "CMS",
      detect({ dom }) {
        if (dom.generator && /blogger/i.test(dom.generator))
          return dom.generator;
      },
    },
    {
      name: "Medium",
      category: "CMS",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("medium.com") || r.name.includes("miro.medium.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Substack",
      category: "CMS",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("substackcdn.com") ||
            r.name.includes("substack.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Discourse",
      category: "CMS",
      detect({ dom }) {
        if (dom.generator && /discourse/i.test(dom.generator))
          return dom.generator;
        if (dom.documentElement.querySelector("#discourse-main"))
          return "#discourse-main";
      },
    },
    {
      name: "MediaWiki",
      category: "CMS",
      detect({ dom }) {
        if (dom.generator && /mediawiki/i.test(dom.generator))
          return dom.generator;
      },
    },
    {
      name: "BigCommerce",
      category: "CMS",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("bigcommerce.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Cargo",
      category: "CMS",
      detect({ dom }) {
        if (dom.generator && /cargo/i.test(dom.generator)) return dom.generator;
      },
    },

    // --- CDN ---

    {
      name: "Cloudflare",
      category: "CDN",
      detect({ resources }) {
        const m = resources.find((r) =>
          /cdnjs\.cloudflare\.com|cloudflareinsights\.com/.test(r.name),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Fastly",
      category: "CDN",
      detect({ resources }) {
        const m = resources.find((r) =>
          /fastly\.net|fastlylb\.net/.test(r.name),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "AWS CloudFront",
      category: "CDN",
      detect({ resources }) {
        const m = resources.find((r) => /cloudfront\.net/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Akamai",
      category: "CDN",
      detect({ resources }) {
        const m = resources.find((r) =>
          /akamai\.net|akamaized\.net|akamaihd\.net/.test(r.name),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "jsDelivr",
      category: "CDN",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("cdn.jsdelivr.net")))
          return "cdn.jsdelivr.net";
      },
    },
    {
      name: "unpkg",
      category: "CDN",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("unpkg.com")))
          return "unpkg.com";
      },
    },
    {
      name: "Google CDN",
      category: "CDN",
      detect({ resources }) {
        const m = resources.find((r) =>
          /ajax\.googleapis\.com|fonts\.gstatic\.com/.test(r.name),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "KeyCDN",
      category: "CDN",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("kxcdn.com")))
          return "kxcdn.com";
      },
    },
    {
      name: "StackPath/MaxCDN",
      category: "CDN",
      detect({ resources }) {
        const m = resources.find((r) =>
          /stackpathcdn\.com|maxcdn\.com|netdna-cdn\.com/.test(r.name),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Bunny CDN",
      category: "CDN",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("b-cdn.net")))
          return "b-cdn.net";
      },
    },
    {
      name: "Azure CDN",
      category: "CDN",
      detect({ resources }) {
        const m = resources.find((r) =>
          /azureedge\.net|azure\.com/.test(r.name),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Imgix",
      category: "CDN",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("imgix.net")))
          return "imgix.net";
      },
    },
    {
      name: "Cloudinary",
      category: "CDN",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("cloudinary.com") ||
            r.name.includes("res.cloudinary.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Uploadcare",
      category: "CDN",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("ucarecdn.com")))
          return "ucarecdn.com";
      },
    },

    // --- Fonts ---

    {
      name: "Google Fonts",
      category: "Fonts",
      detect({ resources }) {
        if (
          resources.some(
            (r) =>
              r.name.includes("fonts.googleapis.com") ||
              r.name.includes("fonts.gstatic.com"),
          )
        ) {
          const families = resources
            .filter((r) => r.name.includes("fonts.googleapis.com"))
            .flatMap((r) => {
              try {
                const params = new URL(r.name).searchParams;
                return (params.get("family") || "")
                  .split("|")
                  .map((f) => f.split(":")[0]);
              } catch {
                return [];
              }
            })
            .filter(Boolean);
          return families.length ? families.join(", ") : true;
        }
      },
    },
    {
      name: "Adobe Fonts",
      category: "Fonts",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("use.typekit.net") ||
            r.name.includes("p.typekit.net"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Font Awesome",
      category: "Fonts",
      detect({ resources }) {
        const m = resources.find((r) =>
          /fontawesome|font-awesome/.test(r.name),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Material Icons",
      category: "Fonts",
      detect({ resources, dom }) {
        const m = resources.find(
          (r) =>
            r.name.includes("material-icons") ||
            r.name.includes("Material+Icons"),
        );
        if (m) return urlHost(m.name);
        if (
          dom.documentElement.querySelector(
            ".material-icons, .material-symbols-outlined",
          )
        )
          return "CSS classes";
      },
    },
    {
      name: "Bootstrap Icons",
      category: "Fonts",
      detect({ resources }) {
        const m = resources.find((r) => /bootstrap-icons/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Fontsource",
      category: "Fonts",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("fontsource"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Bunny Fonts",
      category: "Fonts",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("fonts.bunny.net")))
          return "fonts.bunny.net";
      },
    },
    {
      name: "Lucide Icons",
      category: "Fonts",
      detect({ resources }) {
        const m = resources.find((r) => /lucide/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Heroicons",
      category: "Fonts",
      detect({ resources }) {
        const m = resources.find((r) => /heroicons/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Phosphor Icons",
      category: "Fonts",
      detect({ resources }) {
        const m = resources.find((r) => /phosphor/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Ionicons",
      category: "Fonts",
      detect({ resources }) {
        const m = resources.find((r) => /ionicons/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },

    // --- Analytics ---

    {
      name: "Google Analytics",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("google-analytics.com") ||
            r.name.includes("googletagmanager.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Google Tag Manager",
      category: "Analytics",
      detect({ dom }) {
        if (dom.html.includes("googletagmanager.com/gtm.js")) return true;
      },
    },
    {
      name: "Segment",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("cdn.segment.com") ||
            r.name.includes("api.segment.io"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Hotjar",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("static.hotjar.com") ||
            r.name.includes("script.hotjar.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Mixpanel",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("cdn.mxpnl.com") || r.name.includes("mixpanel.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Plausible",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("plausible.io"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Fathom",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("usefathom.com") ||
            r.name.includes("cdn.usefathom.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Heap",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find((r) =>
          r.name.includes("cdn.heapanalytics.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "PostHog",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("posthog.com") || r.name.includes("us.posthog.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Amplitude",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("cdn.amplitude.com") ||
            r.name.includes("api.amplitude.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Matomo",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find(
          (r) => r.name.includes("matomo") || r.name.includes("piwik"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Clicky",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find((r) =>
          r.name.includes("static.getclicky.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "FullStory",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("fullstory.com") ||
            r.name.includes("rs.fullstory.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "LogRocket",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("cdn.logrocket.io") ||
            r.name.includes("cdn.lr-ingest.io"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Clarity",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("clarity.ms"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Mouseflow",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("mouseflow.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Lucky Orange",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("luckyorange.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Crazy Egg",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("crazyegg.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Optimizely",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("cdn.optimizely.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "LaunchDarkly",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("launchdarkly.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "VWO",
      category: "Analytics",
      detect({ resources }) {
        const m = resources.find((r) =>
          r.name.includes("visualwebsiteoptimizer.com"),
        );
        if (m) return urlHost(m.name);
      },
    },

    // --- Advertising ---

    {
      name: "Facebook Pixel",
      category: "Advertising",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("connect.facebook.net") ||
            r.name.includes("facebook.com/tr"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Google Ads",
      category: "Advertising",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("googleads.g.doubleclick.net") ||
            r.name.includes("googlesyndication.com") ||
            r.name.includes("googleadservices.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Twitter/X Pixel",
      category: "Advertising",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("static.ads-twitter.com") ||
            r.name.includes("analytics.twitter.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "LinkedIn Insight",
      category: "Advertising",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("snap.licdn.com") ||
            r.name.includes("linkedin.com/px"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Pinterest Tag",
      category: "Advertising",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("pintrk") || r.name.includes("ct.pinterest.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "TikTok Pixel",
      category: "Advertising",
      detect({ resources }) {
        const m = resources.find((r) =>
          r.name.includes("analytics.tiktok.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Criteo",
      category: "Advertising",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("static.criteo.net") ||
            r.name.includes("criteo.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "AdRoll",
      category: "Advertising",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("adroll.com") || r.name.includes("d.adroll.com"),
        );
        if (m) return urlHost(m.name);
      },
    },

    // --- Hosting ---

    {
      name: "Vercel",
      category: "Hosting",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("vercel.app") ||
            r.name.includes("vercel.com") ||
            r.name.includes("vercel-scripts.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Netlify",
      category: "Hosting",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("netlify.app") || r.name.includes("netlify.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "GitHub Pages",
      category: "Hosting",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("github.io")))
          return "github.io";
      },
    },
    {
      name: "Firebase",
      category: "Hosting",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("firebaseapp.com") ||
            r.name.includes("firebase.googleapis.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "AWS S3",
      category: "Hosting",
      detect({ resources }) {
        const m = resources.find((r) =>
          /s3[\w-]*\.amazonaws\.com/.test(r.name),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Heroku",
      category: "Hosting",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("herokuapp.com")))
          return "herokuapp.com";
      },
    },
    {
      name: "Google Cloud",
      category: "Hosting",
      detect({ resources }) {
        const m = resources.find((r) =>
          /storage\.googleapis\.com|run\.app|appspot\.com/.test(r.name),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "DigitalOcean",
      category: "Hosting",
      detect({ resources }) {
        const m = resources.find((r) =>
          /digitaloceanspaces\.com|ondigitalocean\.app/.test(r.name),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Render",
      category: "Hosting",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("onrender.com")))
          return "onrender.com";
      },
    },
    {
      name: "Railway",
      category: "Hosting",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("railway.app")))
          return "railway.app";
      },
    },
    {
      name: "Fly.io",
      category: "Hosting",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("fly.dev"))) return "fly.dev";
      },
    },
    {
      name: "Deno Deploy",
      category: "Hosting",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("deno.dev")))
          return "deno.dev";
      },
    },
    {
      name: "Surge",
      category: "Hosting",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("surge.sh")))
          return "surge.sh";
      },
    },
    {
      name: "Cloudflare Pages",
      category: "Hosting",
      detect({ resources }) {
        if (resources.some((r) => r.name.includes("pages.dev")))
          return "pages.dev";
      },
    },
    {
      name: "Supabase",
      category: "Hosting",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("supabase.co") || r.name.includes("supabase.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Convex",
      category: "Hosting",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("convex.cloud"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "PlanetScale",
      category: "Hosting",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("planetscale.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Neon",
      category: "Hosting",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("neon.tech"));
        if (m) return urlHost(m.name);
      },
    },

    // --- CSS ---

    {
      name: "Tailwind CSS",
      category: "CSS",
      detect() {
        for (const sheet of document.styleSheets) {
          try {
            for (const rule of sheet.cssRules) {
              if (rule.cssText && rule.cssText.includes("--tw-"))
                return "--tw-* CSS vars";
            }
          } catch {
            /* cross-origin */
          }
        }
      },
    },
    {
      name: "Bootstrap",
      category: "CSS",
      detect({ resources, dom }) {
        const m = resources.find((r) => /bootstrap/.test(r.name));
        if (m) return urlHost(m.name);
        if (
          dom.documentElement.querySelector(
            ".container .row .col, .btn.btn-primary",
          )
        )
          return "CSS classes";
      },
    },
    {
      name: "Material UI",
      category: "CSS",
      detect({ dom }) {
        if (
          dom.documentElement.querySelector(
            '[class*="MuiBox"],[class*="MuiButton"],[class*="MuiTypography"]',
          )
        )
          return "Mui* classes";
      },
    },
    {
      name: "Bulma",
      category: "CSS",
      detect({ resources }) {
        const m = resources.find((r) => /bulma/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Foundation",
      category: "CSS",
      detect({ resources, dom }) {
        const m = resources.find((r) => /foundation/.test(r.name));
        if (m) return urlHost(m.name);
        if (dom.documentElement.querySelector(".grid-x, .cell, .callout"))
          return "CSS classes";
      },
    },
    {
      name: "Chakra UI",
      category: "CSS",
      detect({ dom }) {
        if (dom.documentElement.querySelector('[class*="chakra-"]'))
          return "chakra-* classes";
      },
    },
    {
      name: "Ant Design",
      category: "CSS",
      detect({ dom }) {
        if (dom.documentElement.querySelector('[class*="ant-"]'))
          return "ant-* classes";
      },
    },
    {
      name: "Semantic UI",
      category: "CSS",
      detect({ resources, dom }) {
        const m = resources.find((r) => /semantic/.test(r.name));
        if (m) return urlHost(m.name);
        if (
          dom.documentElement.querySelector(
            ".ui.container, .ui.button, .ui.segment",
          )
        )
          return "CSS classes";
      },
    },
    {
      name: "Radix UI",
      category: "CSS",
      detect({ dom }) {
        if (
          dom.documentElement.querySelector(
            "[data-radix-popper-content-wrapper], [data-radix-collection-item]",
          )
        )
          return "data-radix-* attrs";
      },
    },
    {
      name: "shadcn/ui",
      category: "CSS",
      detect({ dom }) {
        if (dom.documentElement.querySelector("[data-slot]"))
          return "data-slot attrs";
      },
    },
    {
      name: "DaisyUI",
      category: "CSS",
      detect({ dom }) {
        if (
          dom.documentElement.querySelector(
            ".btn.btn-primary.btn-outline, .card-body, .navbar",
          )
        )
          return "CSS classes";
      },
    },
    {
      name: "Mantine",
      category: "CSS",
      detect({ dom }) {
        if (dom.documentElement.querySelector('[class*="mantine-"]'))
          return "mantine-* classes";
      },
    },
    {
      name: "Pure CSS",
      category: "CSS",
      detect({ resources }) {
        const m = resources.find((r) => /pure-min\.css|purecss/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Tachyons",
      category: "CSS",
      detect({ resources }) {
        const m = resources.find((r) => /tachyons/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "UnoCSS",
      category: "CSS",
      detect() {
        for (const sheet of document.styleSheets) {
          try {
            for (const rule of sheet.cssRules) {
              if (rule.cssText && rule.cssText.includes("--un-"))
                return "--un-* CSS vars";
            }
          } catch {
            /* cross-origin */
          }
        }
      },
    },
    {
      name: "Styled Components",
      category: "CSS",
      detect({ dom }) {
        if (
          dom.documentElement.querySelector(
            "style[data-styled], style[data-styled-components]",
          )
        )
          return "data-styled tags";
      },
    },
    {
      name: "Emotion",
      category: "CSS",
      detect({ dom }) {
        if (dom.documentElement.querySelector("style[data-emotion]"))
          return "data-emotion tags";
      },
    },
    {
      name: "CSS Modules",
      category: "CSS",
      detect({ dom }) {
        const el = dom.documentElement.querySelector('[class*="_"]');
        if (el) {
          const classes = el.className.split(/\s+/);
          if (
            classes.some((c) => /^[a-zA-Z]+_[a-zA-Z]+__[a-zA-Z0-9]+$/.test(c))
          )
            return "hashed class names";
        }
      },
    },

    // --- Error Tracking ---

    {
      name: "Sentry",
      category: "Error Tracking",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("sentry.io") ||
            r.name.includes("browser.sentry-cdn.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Bugsnag",
      category: "Error Tracking",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("bugsnag.com") ||
            r.name.includes("d2wy8f7a9ursnm.cloudfront.net"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Rollbar",
      category: "Error Tracking",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("rollbar.com") ||
            r.name.includes("cdn.rollbar.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Raygun",
      category: "Error Tracking",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("raygun.com") || r.name.includes("cdn.raygun.io"),
        );
        if (m) return urlHost(m.name);
      },
    },

    // --- Monitoring ---

    {
      name: "Datadog",
      category: "Monitoring",
      detect({ resources }) {
        const m = resources.find(
          (r) => r.name.includes("datadoghq.com") || r.name.includes("dd-cdn"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "New Relic",
      category: "Monitoring",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("newrelic.com") ||
            r.name.includes("nr-data.net") ||
            r.name.includes("js-agent.newrelic.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Dynatrace",
      category: "Monitoring",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("dynatrace.com") ||
            r.name.includes("js-cdn.dynatrace.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "SpeedCurve",
      category: "Monitoring",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("speedcurve.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Elastic APM",
      category: "Monitoring",
      detect({ resources }) {
        const m = resources.find((r) => /elastic-apm|apm-rum/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },

    // --- Payment ---

    {
      name: "Stripe",
      category: "Payment",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("js.stripe.com") ||
            r.name.includes("m.stripe.network"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "PayPal",
      category: "Payment",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("paypal.com") ||
            r.name.includes("paypalobjects.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Square",
      category: "Payment",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("squareup.com") || r.name.includes("square.site"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Braintree",
      category: "Payment",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("braintreegateway.com") ||
            r.name.includes("braintree-api.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Klarna",
      category: "Payment",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("klarna.com") || r.name.includes("klarnacdn.net"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Afterpay",
      category: "Payment",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("afterpay.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Paddle",
      category: "Payment",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("paddle.com") || r.name.includes("cdn.paddle.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Chargebee",
      category: "Payment",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("chargebee.com") ||
            r.name.includes("js.chargebee.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Adyen",
      category: "Payment",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("adyen.com"));
        if (m) return urlHost(m.name);
      },
    },

    // --- Chat ---

    {
      name: "Intercom",
      category: "Chat",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("widget.intercom.io") ||
            r.name.includes("intercomcdn.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Zendesk",
      category: "Chat",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("static.zdassets.com") ||
            r.name.includes("zendesk.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Drift",
      category: "Chat",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("drift.com") || r.name.includes("js.driftt.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Crisp",
      category: "Chat",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("client.crisp.chat"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Tawk.to",
      category: "Chat",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("embed.tawk.to"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "LiveChat",
      category: "Chat",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("cdn.livechatinc.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Olark",
      category: "Chat",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("static.olark.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "HubSpot Chat",
      category: "Chat",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("js.usemessages.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Freshdesk",
      category: "Chat",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("freshdesk.com") || r.name.includes("freshchat"),
        );
        if (m) return urlHost(m.name);
      },
    },

    // --- Email ---

    {
      name: "Mailchimp",
      category: "Email",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("chimpstatic.com") ||
            r.name.includes("mailchimp.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "SendGrid",
      category: "Email",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("sendgrid.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Klaviyo",
      category: "Email",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("klaviyo.com") ||
            r.name.includes("static-tracking.klaviyo.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "ConvertKit",
      category: "Email",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("convertkit.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Customer.io",
      category: "Email",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("customer.io") ||
            r.name.includes("customeriocdn.com"),
        );
        if (m) return urlHost(m.name);
      },
    },

    // --- Auth ---

    {
      name: "Auth0",
      category: "Auth",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("auth0.com") || r.name.includes("cdn.auth0.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Okta",
      category: "Auth",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("okta.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Firebase Auth",
      category: "Auth",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("apis.google.com/js/api") ||
            r.name.includes("identitytoolkit.googleapis.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Clerk",
      category: "Auth",
      detect({ resources }) {
        const m = resources.find(
          (r) => r.name.includes("clerk.com") || r.name.includes("clerk.dev"),
        );
        if (m) return urlHost(m.name);
      },
    },

    // --- Search ---

    {
      name: "Algolia",
      category: "Search",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("algolia.net") ||
            r.name.includes("algoliacdn.com") ||
            r.name.includes("algoliasearch"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Elasticsearch",
      category: "Search",
      detect({ resources }) {
        const m = resources.find(
          (r) => r.name.includes("elastic.co") || r.name.includes("found.io"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Meilisearch",
      category: "Search",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("meilisearch"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Typesense",
      category: "Search",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("typesense"));
        if (m) return urlHost(m.name);
      },
    },

    // --- Security ---

    {
      name: "reCAPTCHA",
      category: "Security",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("recaptcha") ||
            r.name.includes("google.com/recaptcha"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "hCaptcha",
      category: "Security",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("hcaptcha.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Cloudflare Turnstile",
      category: "Security",
      detect({ resources }) {
        const m = resources.find((r) =>
          r.name.includes("challenges.cloudflare.com/turnstile"),
        );
        if (m) return urlHost(m.name);
      },
    },

    // --- Media ---

    {
      name: "YouTube",
      category: "Media",
      detect({ resources, dom }) {
        const m = resources.find(
          (r) => r.name.includes("youtube.com") || r.name.includes("ytimg.com"),
        );
        if (m) return urlHost(m.name);
        if (dom.documentElement.querySelector('iframe[src*="youtube.com"]'))
          return "embed";
      },
    },
    {
      name: "Vimeo",
      category: "Media",
      detect({ resources, dom }) {
        const m = resources.find(
          (r) =>
            r.name.includes("vimeo.com") || r.name.includes("vimeocdn.com"),
        );
        if (m) return urlHost(m.name);
        if (dom.documentElement.querySelector('iframe[src*="vimeo.com"]'))
          return "embed";
      },
    },
    {
      name: "Wistia",
      category: "Media",
      detect({ resources }) {
        const m = resources.find(
          (r) => r.name.includes("wistia.com") || r.name.includes("wistia.net"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Mux",
      category: "Media",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("mux.com") || r.name.includes("stream.mux.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "JW Player",
      category: "Media",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("jwplayer.com") || r.name.includes("jwpcdn.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Spotify",
      category: "Media",
      detect({ dom }) {
        if (
          dom.documentElement.querySelector('iframe[src*="open.spotify.com"]')
        )
          return "embed";
      },
    },
    {
      name: "SoundCloud",
      category: "Media",
      detect({ resources, dom }) {
        const m = resources.find((r) => r.name.includes("soundcloud.com"));
        if (m) return urlHost(m.name);
        if (dom.documentElement.querySelector('iframe[src*="soundcloud.com"]'))
          return "embed";
      },
    },

    // --- Maps ---

    {
      name: "Google Maps",
      category: "Maps",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("maps.googleapis.com") ||
            r.name.includes("maps.google.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Mapbox",
      category: "Maps",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("api.mapbox.com") || r.name.includes("mapbox-gl"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Leaflet",
      category: "Maps",
      detect({ resources }) {
        const m = resources.find((r) => /leaflet/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "OpenStreetMap",
      category: "Maps",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("openstreetmap.org") ||
            r.name.includes("tile.osm.org"),
        );
        if (m) return urlHost(m.name);
      },
    },

    // --- Social ---

    {
      name: "Twitter/X Widgets",
      category: "Social",
      detect({ resources }) {
        const m = resources.find((r) =>
          r.name.includes("platform.twitter.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Facebook SDK",
      category: "Social",
      detect({ dom }) {
        if (dom.documentElement.querySelector("#fb-root")) return "#fb-root";
      },
    },
    {
      name: "Instagram Embed",
      category: "Social",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("instagram.com/embed"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Disqus",
      category: "Social",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("disqus.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "AddThis",
      category: "Social",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("addthis.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "ShareThis",
      category: "Social",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("sharethis.com"));
        if (m) return urlHost(m.name);
      },
    },

    // --- Privacy ---

    {
      name: "OneTrust",
      category: "Privacy",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("onetrust.com") ||
            r.name.includes("cdn.cookielaw.org"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Cookiebot",
      category: "Privacy",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("cookiebot.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "TrustArc",
      category: "Privacy",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("trustarc.com") || r.name.includes("truste.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Didomi",
      category: "Privacy",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("didomi.io") ||
            r.name.includes("sdk.privacy-center.org"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Osano",
      category: "Privacy",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("cmp.osano.com"));
        if (m) return urlHost(m.name);
      },
    },

    // --- Testing ---

    {
      name: "Google Optimize",
      category: "Testing",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("optimize.google.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "AB Tasty",
      category: "Testing",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("abtasty.com"));
        if (m) return urlHost(m.name);
      },
    },

    // --- CRM ---

    {
      name: "Salesforce",
      category: "CRM",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("salesforce.com") || r.name.includes("force.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Pardot",
      category: "CRM",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("pardot.com") || r.name.includes("pi.pardot.com"),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Marketo",
      category: "CRM",
      detect({ resources }) {
        const m = resources.find(
          (r) =>
            r.name.includes("marketo.com") ||
            r.name.includes("mktoresp.com") ||
            r.name.includes("marketo.net"),
        );
        if (m) return urlHost(m.name);
      },
    },

    // --- Utilities ---

    {
      name: "Polyfill.io",
      category: "Utilities",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("polyfill.io"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Gravatar",
      category: "Utilities",
      detect({ resources }) {
        const m = resources.find((r) => r.name.includes("gravatar.com"));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Lottie",
      category: "Utilities",
      detect({ resources }) {
        const m = resources.find((r) => /lottie/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Swiper",
      category: "Utilities",
      detect({ resources }) {
        const m = resources.find((r) => /swiper/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Slick Carousel",
      category: "Utilities",
      detect({ resources, dom }) {
        const m = resources.find((r) => /slick/.test(r.name));
        if (m) return urlHost(m.name);
        if (dom.documentElement.querySelector(".slick-slider, .slick-slide"))
          return "CSS classes";
      },
    },
    {
      name: "AOS",
      category: "Utilities",
      detect({ dom }) {
        if (dom.documentElement.querySelector("[data-aos]"))
          return "data-aos attrs";
      },
    },
    {
      name: "Framer Motion",
      category: "Utilities",
      detect({ dom }) {
        if (dom.documentElement.querySelector('[style*="--framer-"]'))
          return "--framer-* CSS vars";
      },
    },
    {
      name: "Prism.js",
      category: "Utilities",
      detect({ dom, resources }) {
        if (
          dom.documentElement.querySelector('[class*="language-"]') &&
          dom.documentElement.querySelector(".token")
        )
          return ".token elements";
        const m = resources.find((r) => /prism/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "Highlight.js",
      category: "Utilities",
      detect({ dom, resources }) {
        if (dom.documentElement.querySelector(".hljs")) return ".hljs elements";
        const m = resources.find((r) =>
          /highlight\.js|highlightjs/.test(r.name),
        );
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "KaTeX",
      category: "Utilities",
      detect({ dom, resources }) {
        if (dom.documentElement.querySelector(".katex"))
          return ".katex elements";
        const m = resources.find((r) => /katex/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "MathJax",
      category: "Utilities",
      detect({ resources }) {
        const m = resources.find((r) => /mathjax/.test(r.name));
        if (m) return urlHost(m.name);
      },
    },
    {
      name: "PWA",
      category: "Utilities",
      detect({ dom }) {
        if (dom.documentElement.querySelector('link[rel="manifest"]'))
          return "manifest link";
      },
    },
    {
      name: "Service Worker",
      category: "Utilities",
      detect({ dom }) {
        if (
          dom.html.includes("serviceWorker.register") ||
          dom.html.includes("navigator.serviceWorker")
        )
          return true;
      },
    },
    {
      name: "AMP",
      category: "Utilities",
      detect({ dom }) {
        if (
          dom.documentElement.hasAttribute("amp") ||
          dom.documentElement.hasAttribute("\u26A1")
        )
          return "amp attr";
        if (dom.documentElement.querySelector('script[src*="ampproject.org"]'))
          return "ampproject.org";
      },
    },

    // --- SEO ---

    {
      name: "Open Graph",
      category: "SEO",
      detect({ dom }) {
        if (dom.documentElement.querySelector('meta[property^="og:"]'))
          return "og:* meta tags";
      },
    },
    {
      name: "Twitter Cards",
      category: "SEO",
      detect({ dom }) {
        if (dom.documentElement.querySelector('meta[name^="twitter:"]'))
          return "twitter:* meta tags";
      },
    },
    {
      name: "JSON-LD",
      category: "SEO",
      detect({ dom }) {
        if (
          dom.documentElement.querySelector(
            'script[type="application/ld+json"]',
          )
        )
          return "ld+json script";
      },
    },
  ];

  function runChecks() {
    const resources = performance.getEntriesByType("resource");
    const generatorMeta = document.querySelector('meta[name="generator"]');
    const dom = {
      generator: generatorMeta ? generatorMeta.getAttribute("content") : "",
      html: document.documentElement.outerHTML.slice(0, 50000),
      documentElement: document.documentElement,
    };

    const results = [];
    for (const check of checks) {
      try {
        const detail = check.detect({ resources, dom });
        if (detail) {
          results.push({
            name: check.name,
            category: check.category,
            detail: typeof detail === "string" ? detail : null,
          });
        }
      } catch (e) {
        // Skip failed checks silently
      }
    }
    return results;
  }

  return runChecks();
})();
