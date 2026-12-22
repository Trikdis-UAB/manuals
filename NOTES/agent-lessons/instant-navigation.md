# Instant navigation: what survives a click inside the site

`navigation.instant` is on. A click on an internal link doesn't load a new page: Material fetches it,
swaps the content (`[data-md-component=container]`, plus the header title and a few meta tags), and
announces the new page on `document$`.

**Inline scripts in the content are re-created without their attributes.** Material runs each one again
as a new `<script>` that carries only its text, so `id`, `type` and the rest are gone. A
`<script type="application/json" id="…">` data block there loses its id, and its JSON is then executed
as JavaScript and throws a SyntaxError. Anything page-independent that a script looks up by id belongs
in `<head>` (a hook's `on_post_page`), which instant navigation leaves alone.

What it cost (2026-12-04): the chat's settings block sat at the end of the content. After the first click
inside the site, `support-chat.js` found no settings and hid the corner button, the home invitation and
the buttons under the G16/G17F/SP3 sections. Only a full page load brought them back. Andrius noticed it
because the invitation was gone after choosing a page. The settings now go in `<head>`.

**Why the tests didn't catch it.** On the local test server every click was a full page load. Material
follows only the sitemap's addresses, and it takes their protocol and host from the page but keeps their
port. The sitemap has no port, so on `:8013` nothing matches. A test that fakes a navigation with
`history.pushState` and `document$.next(document)` keeps the old content, so it can't see what the swap
does. To test a real one, serve a sitemap with the port in it and check that `window` survived the click:
see the test "a click inside the site keeps the corner button…" in `Scripts/check_support_chat_ui.spec.cjs`.
