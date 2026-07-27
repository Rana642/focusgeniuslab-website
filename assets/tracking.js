/* Focus Genius Lab — GTM dataLayer tracking helper
 * Pushes three custom events into dataLayer so GTM can trigger GA4 conversions:
 *   1. outbound_click    → any link to clickbank/digistore24/ingeniuswave
 *   2. form_submit       → email opt-in form submission
 *   3. scroll_75         → user scrolled to 75% of page
 * No page-load impact; single delegated listener + one scroll handler.
 */
(function () {
  var dl = (window.dataLayer = window.dataLayer || []);

  // 1. Outbound affiliate click tracking
  var AFFILIATE_HOSTS = [
    "hop.clickbank.net",
    "ingeniuswave.com",
    "digistore24.com"
  ];
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(href)) return;
    try {
      var url = new URL(href);
      var isAffiliate = AFFILIATE_HOSTS.some(function (h) {
        return url.hostname === h || url.hostname.endsWith("." + h);
      });
      if (!isAffiliate) return;
      var product = "unknown";
      if (url.hostname.indexOf("clickbank") !== -1) product = "genius_switch";
      else if (url.hostname.indexOf("ingeniuswave") !== -1) product = "genius_wave";
      dl.push({
        event: "outbound_click",
        affiliate_product: product,
        outbound_url: href,
        link_text: (a.innerText || "").trim().slice(0, 100),
        page_path: location.pathname
      });
    } catch (_) { /* invalid URL — ignore */ }
  }, true);

  // 2. Email opt-in form submit tracking
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form || form.tagName !== "FORM") return;
    var hasEmail = form.querySelector('input[type="email"]');
    if (!hasEmail) return;
    dl.push({
      event: "form_submit",
      form_id: form.id || "optin_form",
      form_action: form.getAttribute("action") || "",
      page_path: location.pathname
    });
  }, true);

  // 3. Scroll depth (fires once at 75%)
  var scrollFired = false;
  function checkScroll() {
    if (scrollFired) return;
    var doc = document.documentElement;
    var scrollTop = window.pageYOffset || doc.scrollTop;
    var viewH = window.innerHeight || doc.clientHeight;
    var docH = Math.max(doc.scrollHeight, doc.offsetHeight);
    if (docH <= viewH) return;
    var pct = ((scrollTop + viewH) / docH) * 100;
    if (pct >= 75) {
      scrollFired = true;
      dl.push({
        event: "scroll_75",
        page_path: location.pathname
      });
      window.removeEventListener("scroll", onScroll);
    }
  }
  var scrollTimer;
  function onScroll() {
    if (scrollTimer) return;
    scrollTimer = setTimeout(function () {
      scrollTimer = null;
      checkScroll();
    }, 250);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
})();
