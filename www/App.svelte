<script>
  import Footer from "@components/Footer.svelte";
  import Header from "@components/globals/Header.svelte";
  import "@www/data/preview-scoped-styles.css";
  // Bun links only the entry's CSS, not a lazy page's.
  import "svelte-highlight/search.css";
  import { PKG_HOMEPAGE } from "@www/constants";
  import { findRoute } from "@www/routes";
  import { onMount, tick } from "svelte";

  /**
   * @typedef {object} Props
   * @property {import("@www/routes").Route} route
   * @property {import("@www/routes").Page} page
   */

  /** @type {Props} */
  let { route, page } = $props();

  let mounted = $state(false);
  let navigation = 0;

  const description = $derived(
    route.description ??
      `${route.title} — svelte-highlight, a zero-runtime-dependency Svelte syntax-highlighting library.`,
  );

  const canonical = $derived(new URL(route.path, PKG_HOMEPAGE).href);

  onMount(() => {
    mounted = true;
  });

  /** @param {URL} url */
  function scrollTo(url) {
    const id = decodeURIComponent(url.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }

  /**
   * @param {URL} url
   * @param {boolean} push
   */
  async function navigate(url, push) {
    const next = findRoute(url.pathname);
    if (!next) {
      location.assign(url);
      return;
    }
    const id = ++navigation;
    const nextPage = await next.load();
    if (id !== navigation) return;
    if (push) history.pushState(null, "", url);
    if (next !== route) {
      route = next;
      page = nextPage;
      await tick();
    }
    // On back and forward, the browser restores the scroll position.
    if (push || url.hash) scrollTo(url);
  }

  /**
   * The URL of a link to another page of the site that this app renders.
   * @param {Event} event
   */
  function siteLink(event) {
    const anchor =
      event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!(anchor instanceof HTMLAnchorElement)) return undefined;
    if (anchor.target || anchor.hasAttribute("download")) return undefined;
    const url = new URL(anchor.href);
    if (url.origin !== location.origin || !findRoute(url.pathname)) {
      return undefined;
    }
    return url;
  }

  /** @param {MouseEvent} event */
  function onclick(event) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    const url = siteLink(event);
    // A link to a heading on this page scrolls without the router.
    if (!url || (url.pathname === location.pathname && url.hash)) return;
    event.preventDefault();
    navigate(url, true);
  }

  /** @param {Event} event */
  function prefetch(event) {
    const url = siteLink(event);
    if (url) {
      findRoute(url.pathname)
        ?.load()
        .catch(() => {});
    }
  }
</script>

<svelte:head>
  <title>{route.title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonical} />
  <meta property="og:url" content={canonical} />
  <meta property="og:title" content={route.title} />
  <meta property="og:description" content={description} />
</svelte:head>

<svelte:document {onclick} onmouseover={prefetch} onfocusin={prefetch} />
<svelte:window onpopstate={() => navigate(new URL(location.href), false)} />

<Header title={route.title} pathname={route.path}>
  {#key route}
    {#if route.heading}
      <h1 class="mb-5">{route.heading}</h1>
    {/if}
    {#if !route.clientOnly || mounted}
      <page.default {...page.props} />
    {/if}
  {/key}
</Header>
<Footer />
