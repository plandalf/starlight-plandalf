# Plandalf for Starlight

Add a Buy button, an inline Checkout or a Deadline timer. Sellers need a Plandalf account. Free for your first $2k in sales.

Setup guide with screenshots: https://plandalf.com/docs/frameworks/starlight

Tested on Node 24.15.0, Astro 7.5.3, Starlight 0.43.4 and optional @astrojs/markdoc 2.1.7.

~~~sh
npm install https://github.com/plandalf/starlight-plandalf/releases/download/v1.0.0/starlight-plandalf-1.0.0.tgz
~~~

In astro.config.mjs import the plugin and add it to your existing Starlight configuration.

~~~js
import starlightPlandalf from 'starlight-plandalf'
// Inside integrations
starlight({title:'School', plugins:[starlightPlandalf({
  host:'admin.plandalf.dev', mode:'live', everyPage:false
})]})
~~~

These are the defaults. Use a subdomain of plandalf.dev. Deadline timers need your shop's own host. In MDX use these imports after the frontmatter.

~~~mdx
import BuyButton from 'starlight-plandalf/BuyButton.astro'
import Checkout from 'starlight-plandalf/Checkout.astro'
import DeadlineTimer from 'starlight-plandalf/DeadlineTimer.astro'

<BuyButton link="course" label="Join" />

<Checkout link="course" />

<DeadlineTimer slug="spring" />
~~~

With the Astro Markdoc integration installed, import tags in markdoc.config.mjs with `import tags from 'starlight-plandalf/markdoc'` and merge them into your tags object, e.g. `export default {tags}`.

~~~markdoc
{% buy link="course" label="Join" /%}

{% checkout link="course" /%}

{% deadline slug="spring" frame="bar" /%}
~~~

- Checkout link (link) accepts a slug or a pasted HTTP or HTTPS link. Only the last path segment is used. Timer slug (slug on a Deadline timer, optional timer on a button) uses letters, digits, underscores and hyphens.
- Button text (label) defaults to Buy now. Translate plandalf.buy in Starlight or set label.
- Opens as (frame) accepts modal (Centred box), slideout (Panel from the side), bottom (Sheet from the bottom), fullscreen (Full screen).
- Shows as (timer frame) accepts inline (In the page), bar (Floating bar), banner (Strip at the top of the page).
- Checkout size (size) accepts standard (Standard), compact (Compact), wide (Wide), fullscreen (Full screen). Alignment (align) accepts left (Left), centre (Centre), right (Right). CSS class (className) defaults to plandalf-buy.
- Mode (mode) on a button or Checkout accepts live (Live) or test (Test). Omit for Site default. Add your site's address in Plandalf under Settings > Advanced > Test domains and connect a Stripe test account; without both the checkout is live even when you choose Test.

The browser loads https://<host>/js/plandalf-sdk.js asynchronously on the first page with an element, or immediately with everyPage enabled. The SDK stays active across ClientRouter navigation and can fetch Checkout and timer data and blocks.js. Remove any separate SDK installation. The build needs no key or Plandalf requests. See [content security policy](https://plandalf.com/docs/help/troubleshooting#csp).

Before uninstalling, remove the components, imports, tags and plugin configuration, then run npm uninstall starlight-plandalf and rebuild. Run npm test in the source repository. MIT licence.
