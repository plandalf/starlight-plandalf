export function start({ src, everyPage }) {
  let sdk;
  function load() {
    if (
      sdk ||
      (!everyPage &&
        !document.querySelector(
          "[data-plandalf-present],[data-plandalf-mount],[data-plandalf-promo]",
        ))
    )
      return;
    sdk = document.querySelector('script[src="' + src + '"]');
    if (sdk) return;
    sdk = document.createElement("script");
    sdk.async = true;
    sdk.src = src;
    document.head.append(sdk);
  }
  load();
  document.addEventListener("astro:page-load", load);
  // The SDK observes the original body. Keep that node and feed it the
  // swapped contents so its observer can initialise newly arrived elements.
  document.addEventListener("astro:before-swap", (event) => {
    if (!sdk) return;
    const body = document.body;
    const swap = event.swap;
    event.swap = () => {
      swap();
      const next = document.body;
      if (next !== body) {
        for (const attr of [...body.attributes])
          body.removeAttribute(attr.name);
        for (const attr of next.attributes)
          body.setAttribute(attr.name, attr.value);
        body.replaceChildren(...next.childNodes);
        next.replaceWith(body);
      }
      if (!sdk.isConnected) document.head.append(sdk);
    };
  });
}
