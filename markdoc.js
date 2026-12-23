import { component } from "@astrojs/markdoc/config";
function tag(name, fields) {
  return {
    render: component("starlight-plandalf/" + name + ".astro"),
    attributes: Object.fromEntries(
      fields.split(" ").map((key) => [key, { type: String }]),
    ),
  };
}
export default {
  buy: tag("BuyButton", "link label frame size timer align className mode"),
  checkout: tag("Checkout", "link mode"),
  deadline: tag("DeadlineTimer", "slug frame"),
};
