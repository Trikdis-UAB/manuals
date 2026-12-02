#!/usr/bin/env python3
"""Generate the custom homepage layout used on docs.trikdis.com."""
from pathlib import Path

def generate_homepage():
    """Write the custom homepage content to docs/index.md."""

    # Static homepage content tailored for the new UX
    content_en = """---
hide:
  - toc
class: language-home
---

# Installation Manuals

<style>
  nav[aria-label=\"Table of contents\"] {
    display: none !important;
  }
</style>

<div class=\"nav-callout\" role=\"note\">
  <span class=\"nav-callout__icon\" aria-hidden=\"true\">
    <svg viewBox=\"0 0 24 24\" focusable=\"false\" aria-hidden=\"true\">
      <path d=\"M20 11v2H8l5.5 5.5-1.42 1.42L4.16 12l7.92-7.92L13.5 5.5 8 11z\" />
    </svg>
  </span>
  <span class=\"nav-callout__text\">Use the menu on the left to browse manuals by product.</span>
  <span class=\"nav-callout__text--mobile\">Use the ☰ menu to browse manuals by product.</span>
</div>

<!-- Joy's invitation: support-chat.js fills and shows it where the chat is on. -->
<div class=\"trikdocs-chat-invite\" data-chat-placement=\"home\" data-pagefind-ignore hidden></div>

### Quick actions

- Use Search to jump straight to a model or keyword.
- Switch language from the header.

### What's new / Did you know

- Quick installation via the app - enroll and set up devices in minutes using the mobile app (QR-based onboarding).

### Helpful resources

- [Trikdis Support](https://www.trikdis.com/support-ticket/){: target="_blank" rel="noopener" } — open a ticket or contact the help desk.
- [Find a distributor](https://www.trikdis.com/all-distributors/){: target="_blank" rel="noopener" } — connect with a regional partner for training and certification.
"""
    content_lt = """---
hide:
  - toc
class: language-home
---

# Diegimo instrukcijos

<style>
  nav[aria-label=\"Table of contents\"] {
    display: none !important;
  }
</style>

<div class=\"nav-callout\" role=\"note\">
  <span class=\"nav-callout__icon\" aria-hidden=\"true\">
    <svg viewBox=\"0 0 24 24\" focusable=\"false\" aria-hidden=\"true\">
      <path d=\"M20 11v2H8l5.5 5.5-1.42 1.42L4.16 12l7.92-7.92L13.5 5.5 8 11z\" />
    </svg>
  </span>
  <span class=\"nav-callout__text\">Naudokite kairėje esantį meniu, kad rastumėte instrukcijas pagal produktą.</span>
  <span class=\"nav-callout__text--mobile\">Naudokite ☰ meniu, kad rastumėte instrukcijas pagal produktą.</span>
</div>

<!-- Joy's invitation: support-chat.js fills and shows it where the chat is on. -->
<div class=\"trikdocs-chat-invite\" data-chat-placement=\"home\" data-pagefind-ignore hidden></div>

### Greiti veiksmai

- Naudokite paiešką, kad greitai rastumėte modelį ar raktažodį.
- Keiskite kalbą antraštėje.

### Kas naujo / Ar žinojote

- Greitas diegimas per programėlę – įrenginius galima pridėti ir nustatyti per kelias minutes (QR pagrindu).

### Naudingi resursai

- [Trikdis pagalba](https://www.trikdis.com/lt/pagalbos-uzklausa/){: target="_blank" rel="noopener" } — užregistruokite užklausą arba kreipkitės į pagalbą.
- [Rasti prekybininką](https://www.trikdis.com/lt/prekybininkai/){: target="_blank" rel="noopener" } — susisiekite su regioniniu partneriu dėl mokymų ir sertifikavimo.
"""
    content_es = """---
hide:
  - toc
class: language-home
---

# Manuales de instalación

<style>
  nav[aria-label=\"Table of contents\"] {
    display: none !important;
  }
</style>

<div class=\"nav-callout\" role=\"note\">
  <span class=\"nav-callout__icon\" aria-hidden=\"true\">
    <svg viewBox=\"0 0 24 24\" focusable=\"false\" aria-hidden=\"true\">
      <path d=\"M20 11v2H8l5.5 5.5-1.42 1.42L4.16 12l7.92-7.92L13.5 5.5 8 11z\" />
    </svg>
  </span>
  <span class=\"nav-callout__text\">Usa el menú de la izquierda para buscar manuales por producto.</span>
  <span class=\"nav-callout__text--mobile\">Usa el menú ☰ para buscar manuales por producto.</span>
</div>

<!-- Joy's invitation: support-chat.js fills and shows it where the chat is on. -->
<div class=\"trikdocs-chat-invite\" data-chat-placement=\"home\" data-pagefind-ignore hidden></div>

### Acciones rápidas

- Usa la búsqueda para ir directamente a un modelo o palabra clave.
- Cambia el idioma desde el encabezado.

### Novedades / ¿Sabías que?

- Instalación rápida desde la app: registra y configura dispositivos en minutos (con QR).

### Recursos útiles

- [Soporte Trikdis](https://www.trikdis.com/es/solicitud-de-soporte/){: target="_blank" rel="noopener" } — abre un ticket o contacta con soporte.
- [Encontrar un distribuidor](https://www.trikdis.com/es/distribuidores/){: target="_blank" rel="noopener" } — contacta con un socio regional para formación y certificación.
"""
    content_ru = """---
hide:
  - toc
class: language-home
---

# Руководства по установке

<style>
  nav[aria-label=\"Table of contents\"] {
    display: none !important;
  }
</style>

<div class=\"nav-callout\" role=\"note\">
  <span class=\"nav-callout__icon\" aria-hidden=\"true\">
    <svg viewBox=\"0 0 24 24\" focusable=\"false\" aria-hidden=\"true\">
      <path d=\"M20 11v2H8l5.5 5.5-1.42 1.42L4.16 12l7.92-7.92L13.5 5.5 8 11z\" />
    </svg>
  </span>
  <span class=\"nav-callout__text\">Используйте меню слева, чтобы найти руководство по продукту.</span>
  <span class=\"nav-callout__text--mobile\">Используйте меню ☰, чтобы найти руководство по продукту.</span>
</div>

<!-- Joy's invitation: support-chat.js fills and shows it where the chat is on. -->
<div class=\"trikdocs-chat-invite\" data-chat-placement=\"home\" data-pagefind-ignore hidden></div>

### Быстрые действия

- Используйте поиск, чтобы быстро перейти к модели или ключевому слову.
- Переключайте язык в заголовке.

### Новое / Полезно знать

- Быстрая установка через приложение — добавляйте и настраивайте устройства за несколько минут (QR-онбординг).

### Полезные ресурсы

- [Поддержка Trikdis](https://www.trikdis.com/ru/podderzhka/){: target="_blank" rel="noopener" } — создайте запрос или свяжитесь со службой поддержки.
- [Найти дистрибьютора](https://www.trikdis.com/ru/distribyutory/){: target="_blank" rel="noopener" } — свяжитесь с региональным партнёром по обучению и сертификации.
"""

    content_sv = """---
hide:
  - toc
class: language-home
---

# Installationsmanualer

<style>
  nav[aria-label=\"Table of contents\"] {
    display: none !important;
  }
</style>

<div class=\"nav-callout\" role=\"note\">
  <span class=\"nav-callout__icon\" aria-hidden=\"true\">
    <svg viewBox=\"0 0 24 24\" focusable=\"false\" aria-hidden=\"true\">
      <path d=\"M20 11v2H8l5.5 5.5-1.42 1.42L4.16 12l7.92-7.92L13.5 5.5 8 11z\" />
    </svg>
  </span>
  <span class=\"nav-callout__text\">Använd menyn till vänster för att hitta manualen för din produkt.</span>
  <span class=\"nav-callout__text--mobile\">Använd menyn ☰ för att hitta manualen för din produkt.</span>
</div>

### Snabbt till rätt sida

- Sök på modellnamn eller nyckelord för att komma direkt till rätt avsnitt.
- Byt språk uppe i sidhuvudet.

### Bra att veta

- Snabb installation via appen: lägg till och konfigurera enheter på några minuter (QR-kod).

### Användbara länkar

- [Trikdis support](https://www.trikdis.com/support-ticket/){: target="_blank" rel="noopener" } – skicka ett ärende eller kontakta supporten.
- [Hitta en återförsäljare](https://www.trikdis.com/all-distributors/){: target="_blank" rel="noopener" } – kontakta en regional partner för utbildning och certifiering.
"""

    content_fr = """---
hide:
  - toc
class: language-home
---

# Manuels d’installation

<style>
  nav[aria-label=\"Table of contents\"] {
    display: none !important;
  }
</style>

<div class=\"nav-callout\" role=\"note\">
  <span class=\"nav-callout__icon\" aria-hidden=\"true\">
    <svg viewBox=\"0 0 24 24\" focusable=\"false\" aria-hidden=\"true\">
      <path d=\"M20 11v2H8l5.5 5.5-1.42 1.42L4.16 12l7.92-7.92L13.5 5.5 8 11z\" />
    </svg>
  </span>
  <span class=\"nav-callout__text\">Utilisez le menu à gauche pour trouver le manuel de votre produit.</span>
  <span class=\"nav-callout__text--mobile\">Utilisez le menu ☰ pour trouver le manuel de votre produit.</span>
</div>

### Trouver vite la bonne page

- Recherchez un nom de modèle ou un mot-clé pour aller directement à la bonne section.
- Changez de langue en haut de la page.

### Bon à savoir

- Installation rapide avec l’application : ajoutez et configurez un appareil en quelques minutes (code QR).

### Liens utiles

- [Trikdis support](https://www.trikdis.com/support-ticket/){: target="_blank" rel="noopener" } – ouvrez un ticket ou contactez le support.
- [Trouver un distributeur](https://www.trikdis.com/all-distributors/){: target="_blank" rel="noopener" } – contactez un partenaire régional pour la formation et la certification.
"""

    docs_dir = Path(__file__).parent / "docs"
    targets = [
        (docs_dir / "index.md", content_en),
        (docs_dir / "en" / "index.md", content_en),
        (docs_dir / "lt" / "index.md", content_lt),
        (docs_dir / "es" / "index.md", content_es),
        (docs_dir / "ru" / "index.md", content_ru),
        (docs_dir / "sv" / "index.md", content_sv),
        (docs_dir / "fr" / "index.md", content_fr),
    ]
    for target, content in targets:
        target.parent.mkdir(parents=True, exist_ok=True)
        with open(target, "w") as f:
            f.write(content)
        print(f"✓ Generated {target}")

if __name__ == "__main__":
    generate_homepage()
