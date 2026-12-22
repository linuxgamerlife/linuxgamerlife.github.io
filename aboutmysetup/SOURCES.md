# Logo sources and catalog notes

Every built-in option in `catalog.js` has a local file in `logos/`. Nothing is loaded from a remote host at runtime.

All files were retrieved on 2026-12-22. Icon-set sources are pinned to an exact release or commit. Upstream repository links record the branch HEAD commit at retrieval time.

## Sources used

- **Dashboard Icons** (`homarr-labs/dashboard-icons`, commit `a3b1928ca23e`, 2026-12-02): `https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/<name>.svg`. Multicolour current project marks, kept as published.
- **Simple Icons 16.41.0**: `https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/<slug>.svg`. Monochrome marks; filled with the brand colour from `simple-icons.json` in the same release. Marks that fell below 3:1 contrast against the card tile were lightened, or switched to light ink (`#fbfbfb`) when the brand colour is black. Exact changes are listed below.
- **Official upstream repositories and sites**: raw/official SVG or PNG assets at the commit shown (retrieved 2026-12-22). Where the light-for-dark variant exists in the same official repository it is used.
- **Wikimedia Commons**: files fetched through `Special:FilePath` on 2026-12-22.
- **Local project repositories**: KineticWE (`/development/projects/kineticwe`), LGL Text Editor (`/development/projects/lgl-text-editor`) and Luciole (`/development/cool_apps/luciole`), pinned to the commit shown in the table. Umbriel uses the official asset URL `https://assets.noctalia.dev/?file=umbriel.svg`.
- **Original plain text wordmarks**: a last resort for options that have no current official standalone mark in an accessible upstream repository. These are original vector text, not third-party artwork: Black Box, Chromebook, Enlightenment, Fluxbox, IceWM, LeftWM, Legion, MacBook, Midnight Commander, Oils, Openbox, Ranger, Rio, SysVinit, Xmonad, dash, iPad, iPhone, ksh, lf, nano, runit, s6, sh, tcsh, xterm.

## Verification performed

- Every SVG was scanned before shipping: no `<script>`, no inline event handlers, no `javascript:` URIs, no external `href`/`url()` references, no `<foreignObject>`, no `<!ENTITY>`, no `@import`, and no DOCTYPE/XML entity declarations. The only embedded resource is the self-contained base64 PNG inside the Dashboard Icons Ghostty SVG.
- Every file was rendered on the dark card tile colour (`#141414`) in a contact sheet and inspected visually; renamed, recoloured or generated files were checked for legibility on dark.
- Fedora was re-sourced from the official Fedora `fedora-logos` package after the earlier Dashboard Icons Fedora mark was identified as outdated. Alpine was switched from the black Dashboard Icons mark to the current Simple Icons `alpinelinux` mark with a dark-tile fill. Void, Ghostty and Mullvad Browser were compared against official references and confirmed current. The remaining Dashboard Icons (commit `a3b1928ca23e`, 2026-12-02) and Simple Icons 16.41.0 marks were reviewed visually in the contact sheet.
- `aboutmysetup.js` resolves every built-in label/alias to an entry whose `logo` file exists; logo load failures fall back to a monogram and log an error.
- v2.1 catalog notes: Current Distro uses the Distros catalog; SteamOS uses the Dashboard Icons Steam icon-only mark; WildOS, KineticWE (Favorite DE and Favorite WM share `logos/desktop/kineticwe.png`), Umbriel, LGL Text Editor, File Manager and Phone OS remain in the catalog; every catalog array is sorted alphabetically by label.
- v2.2 catalog notes: Favorite Distro removed; Second Favorite replaced by Alternative; Desktop Shell re-added with the v2 desktopShell catalog; no bars.
- v2.2.1 catalog notes: Helium added to browsers; KWin added to WMs.
- v2.2.2 catalog notes: PlayStation and Xbox added to devices, no version variants.
- v2.2.3 catalog/rename note: renamed the builder to About My Setup (component, catalog and logos under `aboutmysetup/`); card subtitle is now Linux Gamer Life Edition; catalog entries unchanged.
- v2.2.4 catalog note: Nintendo added to devices; no version variants.

## Catalog counts

| Catalog | Options |
| --- | --- |
| desktopShell | 9 |
| distros | 32 |
| desktop | 13 |
| wm | 20 |
| init | 6 |
| shell | 11 |
| terminal | 15 |
| editor | 15 |
| browser | 14 |
| fileManager | 13 |
| device | 17 |
| phoneOs | 10 |

## Logo files


### browser

| File | Built-in option(s) | Source | Retrieved | Processing |
| --- | --- | --- | --- | --- |
| `logos/browser/chromium.svg` | Chromium | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/chromium.svg | 2026-12-22 | none (kept as published) |
| `logos/browser/edge.svg` | Edge | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/microsoft-edge.svg | 2026-12-22 | none (kept as published) |
| `logos/browser/firefox.svg` | Firefox, Firefox (Arkenfox) | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/firefox.svg | 2026-12-22 | none (kept as published) |
| `logos/browser/floorp.svg` | Floorp | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/floorp.svg | 2026-12-22 | none (kept as published) |
| `logos/browser/google-chrome.svg` | Google Chrome | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/google-chrome.svg | 2026-12-22 | none (kept as published) |
| `logos/browser/helium.svg` | Helium | Official upstream: imputnet/helium @ f7282c5b0053ffb48c7c667fe41b9b680d3040cc (branch HEAD on 2026-12-22). URL: https://github.com/imputnet/helium/blob/f7282c5b0053ffb48c7c667fe41b9b680d3040cc/resources/branding/product_logo.svg | 2026-12-22 | none (kept as published) |
| `logos/browser/librewolf.svg` | LibreWolf | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/librewolf.svg | 2026-12-22 | none (kept as published) |
| `logos/browser/mullvad-browser.svg` | Mullvad Browser | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/mullvad-browser.svg | 2026-12-22 | none (kept as published) |
| `logos/browser/opera.svg` | Opera | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/opera.svg | 2026-12-22 | none (kept as published) |
| `logos/browser/tor-browser.svg` | Tor Browser | Official upstream: TheTorProject/tor-media @ 25a7a48199a00da805fdc8de2a2f662b170bcead (branch HEAD on 2026-12-22). URL: https://github.com/TheTorProject/tor-media/blob/25a7a48199a00da805fdc8de2a2f662b170bcead/Tor%20Browser/Browser_Icon.svg | 2026-12-22 | XML prolog and DOCTYPE stripped; artwork unchanged |
| `logos/browser/vivaldi.svg` | Vivaldi | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/vivaldi.svg | 2026-12-22 | none (kept as published) |
| `logos/browser/waterfox.svg` | Waterfox | Official upstream: BrowserWorks/website @ 00de5038cb8d71963ce4e1708b94912768cea76b (branch HEAD on 2026-12-22). URL: https://github.com/BrowserWorks/website/blob/00de5038cb8d71963ce4e1708b94912768cea76b/public/images/waterfox-icon.svg | 2026-12-22 | official website icon SVG, unchanged |
| `logos/browser/zen-browser.svg` | Zen Browser | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/zen-browser.svg | 2026-12-22 | none (kept as published) |

### desktop-shell

| File | Built-in option(s) | Source | Retrieved | Processing |
| --- | --- | --- | --- | --- |
| `logos/desktop-shell/caelestia-shell.svg` | Caelestia Shell | Official upstream: caelestia-dots/shell @ ebe500dd4262158962ddde541511141b3214d284 (branch HEAD on 2026-12-22). URL: https://github.com/caelestia-dots/shell/blob/ebe500dd4262158962ddde541511141b3214d284/assets/logo.svg | 2026-12-22 | dark fills #010203 changed to #fbfbfb for dark tiles; artwork unchanged |
| `logos/desktop-shell/dankmaterialshell.svg` | DankMaterialShell | Official upstream: AvengeMedia/DankMaterialShell @ 9b8399966ab3a56125fc1da1e0175c5fb624e738 (branch HEAD on 2026-12-22). URL: https://github.com/AvengeMedia/DankMaterialShell/blob/9b8399966ab3a56125fc1da1e0175c5fb624e738/assets/dev.duxlabs.shell.svg | 2026-12-22 | official Dux app mark; assets/duxlogo.svg is identical; unchanged |
| `logos/desktop-shell/noctalia.svg` | Noctalia | Official upstream: noctalia-dev/noctalia @ 454e206ebf0303e69e9ad491cd95cf00dbd01055 (branch HEAD on 2026-12-22). URL: https://github.com/noctalia-dev/noctalia/blob/454e206ebf0303e69e9ad491cd95cf00dbd01055/assets/noctalia.svg | 2026-12-22 | unchanged |
| `logos/desktop-shell/phosh.png` | Phosh | Official Phosh site logo: https://phosh.mobi/images/logo.png (retrieved 2026-12-22; Phosh project repo gitlab.gnome.org/World/Phosh/phosh) | 2026-12-22 | resized from 1337x1052 to 256x201 RGBA PNG, optimised; official tiger logo, transparency kept |

### desktop

| File | Built-in option(s) | Source | Retrieved | Processing |
| --- | --- | --- | --- | --- |
| `logos/desktop/budgie.png` | Budgie | Official upstream: BuddiesOfBudgie/budgie-desktop @ 16b13ca111375215ab347d0173c4bd3c1ddf44b9 (branch HEAD on 2026-12-22). URL: https://github.com/BuddiesOfBudgie/budgie-desktop/blob/16b13ca111375215ab347d0173c4bd3c1ddf44b9/.github/logo.png | 2026-12-22 | official repository logo PNG, unchanged |
| `logos/desktop/cinnamon.svg` | Cinnamon | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/cinnamon.svg | 2026-12-22 | monochrome SVG filled with brand colour #dc682e |
| `logos/desktop/cosmic.svg` | COSMIC | Official upstream: system76/brand @ bed1fd3fd39d3f3371c57f15878195888c617777 (branch HEAD on 2026-12-22). URL: https://github.com/system76/brand/blob/bed1fd3fd39d3f3371c57f15878195888c617777/COSMIC%20branding/cosmic%20logo%20white%20+%20gradient%20mark.svg | 2026-12-22 | white plus gradient mark variant for dark backgrounds, unchanged |
| `logos/desktop/deepin.svg` | Deepin | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/deepin.svg | 2026-12-22 | monochrome SVG filled with brand colour #007cff |
| `logos/desktop/enlightenment.svg` | Enlightenment | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'Enlightenment', light ink fill #f2f2f2 |
| `logos/desktop/gnome.svg` | GNOME | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/gnome.svg | 2026-12-22 | monochrome SVG filled with brand colour #4a86cf |
| `logos/desktop/kde-plasma.svg` | KDE Plasma | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/kdeplasma.svg | 2026-12-22 | monochrome SVG filled with brand colour #1d99f3 |
| `logos/desktop/kineticwe.png` | KineticWE, KineticWE | Local repo /development/projects/kineticwe @ cfb0afa368a305ff02d5a6abc1b8c5522b2fbfb0 (origin theblack-don/KineticWE), path kineticwe_logo.png | 2026-12-22 | resized from 738x1004 to 188x256 RGBA PNG, optimised; transparency and aspect ratio kept; same file reused by Favorite DE and Favorite WM |
| `logos/desktop/lxde.svg` | LXDE | Official upstream: lxde/lxde.github.io @ 8a8318d826eff57ebf7bb1c0adea0866ab5c2ba0 (branch HEAD on 2026-12-22). URL: https://github.com/lxde/lxde.github.io/blob/8a8318d826eff57ebf7bb1c0adea0866ab5c2ba0/images/lxde-logo.svg | 2026-12-22 | unchanged |
| `logos/desktop/lxqt.png` | LXQt | Official upstream: lxqt/lxqt.github.io @ 1ee229b5154e2d4a10a50bfb1ece4434500b32a4 (branch HEAD on 2026-12-22). URL: https://github.com/lxqt/lxqt.github.io/blob/1ee229b5154e2d4a10a50bfb1ece4434500b32a4/images/lxqt-white.png | 2026-12-22 | official white wordmark PNG, unchanged |
| `logos/desktop/mate.svg` | MATE | Official upstream: mate-desktop/mate-desktop @ cf8cb4461c2a4d9cfc00dbb9e1eacddc248e0ef5 (branch HEAD on 2026-12-22). URL: https://github.com/mate-desktop/mate-desktop/blob/cf8cb4461c2a4d9cfc00dbb9e1eacddc248e0ef5/icons/scalable/apps/mate-desktop.svg | 2026-12-22 | unchanged |
| `logos/desktop/pantheon.svg` | Pantheon | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/pantheon.svg | 2026-12-22 | monochrome SVG filled with brand colour #ffdc28 |
| `logos/desktop/xfce.svg` | Xfce | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/xfce.svg | 2026-12-22 | monochrome SVG filled with brand colour #2284f2 |

### device

| File | Built-in option(s) | Source | Retrieved | Processing |
| --- | --- | --- | --- | --- |
| `logos/device/android.svg` | Android, Android | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/android.svg | 2026-12-22 | none (kept as published) |
| `logos/device/apple.svg` | Apple | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/apple-light.svg | 2026-12-22 | none (kept as published) |
| `logos/device/chromebook.svg` | Chromebook | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'Chromebook', light ink fill #f2f2f2 |
| `logos/device/framework.svg` | Framework | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/framework.svg | 2026-12-22 | monochrome SVG filled with brand colour #000000; fill #fbfbfb (light ink variant; brand colour #000000 is invisible on dark tiles) |
| `logos/device/ipad.svg` | iPad | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'iPad', light ink fill #f2f2f2 |
| `logos/device/iphone.svg` | iPhone | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'iPhone', light ink fill #f2f2f2 |
| `logos/device/legion.svg` | Legion | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'Legion', light ink fill #f2f2f2 |
| `logos/device/linux-pc.svg` | Linux PC | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/linux.svg | 2026-12-22 | none (kept as published) |
| `logos/device/macbook.svg` | MacBook | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'MacBook', light ink fill #f2f2f2 |
| `logos/device/nintendo.svg` | Nintendo | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/nintendo-switch.svg | 2026-12-22 | none (kept as published) |
| `logos/device/playstation.svg` | PlayStation | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/playstation.svg | 2026-12-22 | none (kept as published) |
| `logos/device/raspberry-pi.svg` | Raspberry Pi | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/raspberry-pi.svg | 2026-12-22 | none (kept as published) |
| `logos/device/rog-ally.svg` | ROG Ally | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/asus-rog.svg | 2026-12-22 | none (kept as published) |
| `logos/device/steam-deck.svg` | Steam Deck | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/steamdeck.svg | 2026-12-22 | monochrome SVG filled with brand colour #1a9fff |
| `logos/device/thinkpad.svg` | ThinkPad | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/thinkpad.svg | 2026-12-22 | monochrome SVG filled with brand colour #ee2624 |
| `logos/device/windows-pc.svg` | Windows PC | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/windows-11.svg | 2026-12-22 | none (kept as published) |
| `logos/device/xbox.svg` | Xbox | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/xbox.svg | 2026-12-22 | none (kept as published) |

### distros

| File | Built-in option(s) | Source | Retrieved | Processing |
| --- | --- | --- | --- | --- |
| `logos/distros/alpine.svg` | Alpine | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/alpinelinux.svg | 2026-12-22 | monochrome SVG filled with brand colour #0d597f; fill lightened from #0d597f to #256a8c for dark-tile contrast |
| `logos/distros/arch.svg` | Arch | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/arch-linux.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/artix.svg` | Artix | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/artixlinux.svg | 2026-12-22 | monochrome SVG filled with brand colour #10a0cc |
| `logos/distros/bazzite.svg` | Bazzite | Official upstream: ublue-os/bazzite @ 7f9bea07279444adb1d084a949a4a88a8711dbc2 (branch HEAD on 2026-12-22). URL: https://github.com/ublue-os/bazzite/blob/7f9bea07279444adb1d084a949a4a88a8711dbc2/press_kit/Bazzite_Color.svg | 2026-12-22 | icon-only colour mark from the official press kit, unchanged (wordmark lockup not used) |
| `logos/distros/cachyos.svg` | CachyOS | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/cachyos.svg | 2026-12-22 | monochrome SVG filled with brand colour #00aa88 |
| `logos/distros/debian.svg` | Debian | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/debian-linux.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/deepin.svg` | Deepin | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/deepin.svg | 2026-12-22 | monochrome SVG filled with brand colour #007cff |
| `logos/distros/elementary-os.svg` | elementary OS | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/elementary.svg | 2026-12-22 | monochrome SVG filled with brand colour #64baff |
| `logos/distros/endeavouros.svg` | EndeavourOS | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/endeavouros-linux.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/fedora.svg` | Fedora | Official Fedora fedora-logos package 46.1.0 (Fedora Forge design/packages @ f41b1af69f492e3b8921c1426cb1419ca2efd7ad, 2026-11-20). URL: https://forge.fedoraproject.org/design/packages/src/branch/master/fedora-logos/icons/hicolor/scalable/apps/fedora-logo-icon.svg | 2026-12-22 | official current Fedora app icon mark, unchanged; replaces the outdated Dashboard Icons Fedora mark |
| `logos/distros/garuda-linux.svg` | Garuda Linux | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/garuda-linux.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/gentoo.svg` | Gentoo | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/gentoo-linux.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/kali-linux.svg` | Kali Linux | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/kali-linux.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/kde-neon.svg` | KDE neon | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/kdeneon.svg | 2026-12-22 | monochrome SVG filled with brand colour #3dc08d |
| `logos/distros/linux-mint.svg` | Linux Mint | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/linux-mint.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/manjaro.svg` | Manjaro | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/manjaro-linux.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/mx-linux.svg` | MX Linux | Wikimedia Commons: File:MX_Linux_Logo_white.svg (Special:FilePath, 2026-12-22). URL: https://commons.wikimedia.org/wiki/Special:FilePath/MX_Linux_Logo_white.svg | 2026-12-22 | white logo variant for dark backgrounds, unchanged |
| `logos/distros/nixos.svg` | NixOS | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/nixos.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/nobara.svg` | Nobara | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/nobaralinux.svg | 2026-12-22 | monochrome SVG filled with brand colour #000000; fill #fbfbfb (light ink variant; brand colour #000000 is invisible on dark tiles) |
| `logos/distros/omarchy.svg` | Omarchy | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/omarchy.svg | 2026-12-22 | monochrome SVG filled with brand colour #9ece6a |
| `logos/distros/opensuse.svg` | openSUSE | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/opensuse.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/parrot-os.svg` | Parrot OS | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/parrotsecurity.svg | 2026-12-22 | monochrome SVG filled with brand colour #15e0ed |
| `logos/distros/pop-os.svg` | Pop!_OS | Official upstream: system76/brand @ bed1fd3fd39d3f3371c57f15878195888c617777 (branch HEAD on 2026-12-22). URL: https://github.com/system76/brand/blob/bed1fd3fd39d3f3371c57f15878195888c617777/Pop_OS%20branding/Pop_icon.svg | 2026-12-22 | unchanged |
| `logos/distros/raspberry-pi-os.svg` | Raspberry Pi OS | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/raspberry-pi.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/slackware.svg` | Slackware | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/slackware.svg | 2026-12-22 | monochrome SVG filled with brand colour #000000; fill #fbfbfb (light ink variant; brand colour #000000 is invisible on dark tiles) |
| `logos/distros/solus.svg` | Solus | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/solus.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/steamos.svg` | SteamOS | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/steam.svg | 2026-12-22 | current Steam icon-only mark (blue gradient circle, no wordmark), kept as published; replaces the earlier SteamOS text wordmark |
| `logos/distros/tails.svg` | Tails | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/tails.svg | 2026-12-22 | monochrome SVG filled with brand colour #56347c; fill lightened from #56347c to #785d96 for dark-tile contrast |
| `logos/distros/ubuntu.svg` | Ubuntu | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/ubuntu-linux.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/void.svg` | Void | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/void-linux.svg | 2026-12-22 | none (kept as published) |
| `logos/distros/wildos.svg` | WildOS | Official upstream: wildorigins/wildos @ 41d8228a2c76c5896c14355573244ac3327a137a (branch HEAD on 2026-12-22). URL: https://github.com/wildorigins/wildos/blob/41d8228a2c76c5896c14355573244ac3327a137a/branding/logo/wild-os-mark.svg | 2026-12-22 | transparent icon mark wild-os-mark.svg; transparent padding cropped via viewBox; white-box icon variants not used |
| `logos/distros/zorin-os.svg` | Zorin OS | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/zorin-linux.svg | 2026-12-22 | none (kept as published) |

### editor

| File | Built-in option(s) | Source | Retrieved | Processing |
| --- | --- | --- | --- | --- |
| `logos/editor/emacs.svg` | Emacs | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/emacs.svg | 2026-12-22 | none (kept as published) |
| `logos/editor/geany.svg` | Geany | Official upstream: geany/geany @ 36d963df7c490cce6713f03afd994bf2633cf503 (branch HEAD on 2026-12-22). URL: https://github.com/geany/geany/blob/36d963df7c490cce6713f03afd994bf2633cf503/icons/scalable/geany.svg | 2026-12-22 | unchanged |
| `logos/editor/helix.svg` | Helix | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/helix.svg | 2026-12-22 | none (kept as published) |
| `logos/editor/kakoune.svg` | Kakoune | Official upstream: mawww/kakoune @ 4c57a24166894ceab3d47e9c9122dc2373e93630 (branch HEAD on 2026-12-22). URL: https://github.com/mawww/kakoune/blob/4c57a24166894ceab3d47e9c9122dc2373e93630/doc/kakoune_logo.svg | 2026-12-22 | unchanged |
| `logos/editor/kate.svg` | Kate | Official upstream: KDE/kate @ 41d227b0e43e133523eefdda9423370770840492 (branch HEAD on 2026-12-22). URL: https://github.com/KDE/kate/blob/41d227b0e43e133523eefdda9423370770840492/apps/kate/icons/unix/sc-apps-kate.svg | 2026-12-22 | unchanged |
| `logos/editor/lapce.svg` | Lapce | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/lapce.svg | 2026-12-22 | monochrome SVG filled with brand colour #3b82f6 |
| `logos/editor/lgl-text-editor.png` | LGL Text Editor | Local repo /development/projects/lgl-text-editor @ 349a15eb6f13d4ee0240e9adf44ab29fcbd1395e (origin linuxgamerlife/lgl-text-editor), path packaging/icons/256x256/lgl-text-editor.png (1024 px original at packaging/icons/lgl-text-editor.png) | 2026-12-22 | resized from 256x256 to 256x256 RGBA PNG, optimised; 256x256 variant re-saved as optimised PNG |
| `logos/editor/micro.svg` | Micro | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/microeditor.svg | 2026-12-22 | monochrome SVG filled with brand colour #2e3192; fill lightened from #2e3192 to #585aa8 for dark-tile contrast |
| `logos/editor/nano.svg` | Nano | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'nano', light ink fill #f2f2f2 |
| `logos/editor/neovim.svg` | Neovim | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/neovim.svg | 2026-12-22 | none (kept as published) |
| `logos/editor/sublime-text.svg` | Sublime Text | Sublime Text official site: https://www.sublimetext.com/images/logo.svg | 2026-12-22 | XML prolog and DOCTYPE stripped; artwork unchanged |
| `logos/editor/vim.svg` | Vim | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/vim.svg | 2026-12-22 | none (kept as published) |
| `logos/editor/vscode.svg` | VS Code | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/vscode.svg | 2026-12-22 | none (kept as published) |
| `logos/editor/vscodium.svg` | VSCodium | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/vscodium.svg | 2026-12-22 | monochrome SVG filled with brand colour #2f80ed |
| `logos/editor/zed.svg` | Zed | Official upstream: zed-industries/zed @ 424843ec7fd80495be12ed3d7daaa4f4dbc4dacf (branch HEAD on 2026-12-22). URL: https://github.com/zed-industries/zed/blob/424843ec7fd80495be12ed3d7daaa4f4dbc4dacf/assets/images/zed_logo.svg | 2026-12-22 | fill changed from black to #fbfbfb for dark tiles |

### file-manager

| File | Built-in option(s) | Source | Retrieved | Processing |
| --- | --- | --- | --- | --- |
| `logos/file-manager/dolphin.svg` | Dolphin | Official upstream: KDE/dolphin @ aa113fa925c630bf8d0bafc0071a2ce79c60c6b2 (branch HEAD on 2026-12-22). URL: https://github.com/KDE/dolphin/blob/aa113fa925c630bf8d0bafc0071a2ce79c60c6b2/src/icons/org.kde.dolphin.svg | 2026-12-22 | unchanged |
| `logos/file-manager/doublecmd.svg` | Double Commander | Official upstream: doublecmd/doublecmd @ 90e9cbb3bb76c258acdaac88262e5d2ecf1f1b70 (branch HEAD on 2026-12-22). URL: https://github.com/doublecmd/doublecmd/blob/90e9cbb3bb76c258acdaac88262e5d2ecf1f1b70/pixmaps/mainicon/dc_256.svg | 2026-12-22 | unchanged |
| `logos/file-manager/gnome-files.svg` | GNOME Files | Official upstream: GNOME/nautilus @ 46ddf262b21c963629d6f38396cac26a512cd4bd (branch HEAD on 2026-12-22). URL: https://github.com/GNOME/nautilus/blob/46ddf262b21c963629d6f38396cac26a512cd4bd/data/icons/hicolor/scalable/apps/org.gnome.Nautilus.svg | 2026-12-22 | unchanged |
| `logos/file-manager/krusader.svg` | Krusader | Official upstream: KDE/krusader @ 0a97cc75b64ad571aa03ef87fdadb17479a5e871 (branch HEAD on 2026-12-22). URL: https://github.com/KDE/krusader/blob/0a97cc75b64ad571aa03ef87fdadb17479a5e871/app/resources/SVGs/logo_full_color.svg | 2026-12-22 | official wordmark logo; transparent page padding cropped via viewBox to the artwork bounds; artwork unchanged |
| `logos/file-manager/lf.svg` | lf | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'lf', light ink fill #f2f2f2 |
| `logos/file-manager/luciole.svg` | Luciole | Local repo /development/cool_apps/luciole @ eda37c32ac76ee7042c4c1d837dcf530673a0eb5 (origin /development/cool_apps/lgl-luciole.git), path assets/icons/com.linuxgamerlife.lgl-luciole.svg | 2026-12-22 | unchanged |
| `logos/file-manager/midnight-commander.svg` | Midnight Commander | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'Midnight Commander', light ink fill #f2f2f2 |
| `logos/file-manager/nemo.svg` | Nemo | Official upstream: linuxmint/nemo @ 4aea5878ddc2ce4ce0e086980f080b14ed6f1111 (branch HEAD on 2026-12-22). URL: https://github.com/linuxmint/nemo/blob/4aea5878ddc2ce4ce0e086980f080b14ed6f1111/data/icons/hicolor/apps/scalable/nemo.svg | 2026-12-22 | unchanged |
| `logos/file-manager/pcmanfm.svg` | PCManFM | Official upstream: lxqt/pcmanfm-qt @ 607e8db0f5656d82487795952cd87a2ffc1fb9ef (branch HEAD on 2026-12-22). URL: https://github.com/lxqt/pcmanfm-qt/blob/607e8db0f5656d82487795952cd87a2ffc1fb9ef/icons/pcmanfm-qt.svg | 2026-12-22 | unchanged |
| `logos/file-manager/ranger.svg` | Ranger | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'Ranger', light ink fill #f2f2f2 |
| `logos/file-manager/thunar.svg` | Thunar | Official upstream: xfce-mirror/thunar @ 253cf5f219427c6edda4b85dfcb8d62c27e666ff (branch HEAD on 2026-12-22). URL: https://github.com/xfce-mirror/thunar/blob/253cf5f219427c6edda4b85dfcb8d62c27e666ff/icons/scalable/org.xfce.thunar.svg | 2026-12-22 | unchanged |
| `logos/file-manager/vifm.svg` | Vifm | Official upstream: vifm/vifm @ ca46830977567a7aea62cb2457e62d4087a112da (branch HEAD on 2026-12-22). URL: https://github.com/vifm/vifm/blob/ca46830977567a7aea62cb2457e62d4087a112da/data/graphics/vifm.svg | 2026-12-22 | unchanged |
| `logos/file-manager/yazi.png` | Yazi | Official upstream: sxyazi/yazi @ cc02615c7cfba9371273e16b911bfa0776f55a16 (branch HEAD on 2026-12-22). URL: https://github.com/sxyazi/yazi/blob/cc02615c7cfba9371273e16b911bfa0776f55a16/assets/logo.png | 2026-12-22 | resized from 1254x1260 to 255x256 RGBA PNG, optimised; transparency and aspect ratio kept |

### init

| File | Built-in option(s) | Source | Retrieved | Processing |
| --- | --- | --- | --- | --- |
| `logos/init/dinit.png` | dinit | Official upstream: davmac314/dinit @ f7193055dca0c65bb6ec5d4a41193be63f552183 (branch HEAD on 2026-12-22). URL: https://github.com/davmac314/dinit/blob/f7193055dca0c65bb6ec5d4a41193be63f552183/doc/dinit-logo.png | 2026-12-22 | official logo PNG, unchanged |
| `logos/init/openrc.png` | OpenRC | Wikimedia Commons: File:OpenRC_Logo.jpg (Special:FilePath, 2026-12-22). URL: https://commons.wikimedia.org/wiki/Special:FilePath/OpenRC_Logo.jpg | 2026-12-22 | JPEG grey background keyed out to transparency, recoloured light ink, cropped and centred in 256x256 PNG |
| `logos/init/runit.svg` | runit | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'runit', light ink fill #f2f2f2 |
| `logos/init/s6.svg` | s6 | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 's6', light ink fill #f2f2f2 |
| `logos/init/systemd.svg` | systemd | Wikimedia Commons: File:Systemd_logo_(no_wordmark).svg (Special:FilePath, 2026-12-22). URL: https://commons.wikimedia.org/wiki/Special:FilePath/Systemd_logo_(no_wordmark).svg | 2026-12-22 | unchanged |
| `logos/init/sysvinit.svg` | SysVinit | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'SysVinit', light ink fill #f2f2f2 |

### phone-os

| File | Built-in option(s) | Source | Retrieved | Processing |
| --- | --- | --- | --- | --- |
| `logos/phone-os/calyxos.svg` | CalyxOS | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/calyxos.svg | 2026-12-22 | none (kept as published) |
| `logos/phone-os/e-os.svg` | /e/OS | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/murena.svg | 2026-12-22 | none (kept as published) |
| `logos/phone-os/grapheneos.svg` | GrapheneOS | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/grapheneos.svg | 2026-12-22 | monochrome SVG filled with brand colour #0053a3; fill lightened from #0053a3 to #1a64ac for dark-tile contrast |
| `logos/phone-os/harmonyos.svg` | HarmonyOS | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/harmonyos.svg | 2026-12-22 | monochrome SVG filled with brand colour #000000; fill #fbfbfb (light ink variant; brand colour #000000 is invisible on dark tiles) |
| `logos/phone-os/ios.svg` | iOS | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/ios.svg | 2026-12-22 | monochrome SVG filled with brand colour #000000; fill #fbfbfb (light ink variant; brand colour #000000 is invisible on dark tiles) |
| `logos/phone-os/kaios.svg` | KaiOS | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/kaios.svg | 2026-12-22 | monochrome SVG filled with brand colour #6f02b5; fill lightened from #6f02b5 to #9341c8 for dark-tile contrast |
| `logos/phone-os/lineageos.svg` | LineageOS | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/lineageos.svg | 2026-12-22 | monochrome SVG filled with brand colour #167c80 |
| `logos/phone-os/postmarketos.svg` | postmarketOS | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/postmarketos.svg | 2026-12-22 | none (kept as published) |
| `logos/phone-os/sailfish-os.svg` | Sailfish OS | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/sailfishos-dark.svg | 2026-12-22 | none (kept as published) |

### shell

| File | Built-in option(s) | Source | Retrieved | Processing |
| --- | --- | --- | --- | --- |
| `logos/shell/bash.svg` | Bash | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/gnubash.svg | 2026-12-22 | monochrome SVG filled with brand colour #4eaa25 |
| `logos/shell/dash.svg` | dash | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'dash', light ink fill #f2f2f2 |
| `logos/shell/elvish.svg` | Elvish | Official upstream: elves/elvish @ 26a8bd5c4ee1eb5c0a2d53578d0368de2b8b3274 (branch HEAD on 2026-12-22). URL: https://github.com/elves/elvish/blob/26a8bd5c4ee1eb5c0a2d53578d0368de2b8b3274/branding/logo.svg | 2026-12-22 | unchanged |
| `logos/shell/fish.svg` | Fish | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/fishshell.svg | 2026-12-22 | monochrome SVG filled with brand colour #34c534 |
| `logos/shell/ksh.svg` | Ksh | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'ksh', light ink fill #f2f2f2 |
| `logos/shell/nushell.svg` | Nushell | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/nushell.svg | 2026-12-22 | monochrome SVG filled with brand colour #4e9a06 |
| `logos/shell/oils.svg` | Oils | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'Oils', light ink fill #f2f2f2 |
| `logos/shell/powershell.svg` | PowerShell | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/powershell.svg | 2026-12-22 | none (kept as published) |
| `logos/shell/sh.svg` | sh/POSIX | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'sh', light ink fill #f2f2f2 |
| `logos/shell/tcsh.svg` | Tcsh | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'tcsh', light ink fill #f2f2f2 |
| `logos/shell/zsh.svg` | Zsh | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/zsh.svg | 2026-12-22 | monochrome SVG filled with brand colour #f15a24 |

### terminal

| File | Built-in option(s) | Source | Retrieved | Processing |
| --- | --- | --- | --- | --- |
| `logos/terminal/alacritty.svg` | Alacritty | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/alacritty.svg | 2026-12-22 | monochrome SVG filled with brand colour #f46d01 |
| `logos/terminal/black-box.svg` | Black Box | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'Black Box', light ink fill #f2f2f2 |
| `logos/terminal/foot.svg` | foot | Official upstream: codeberg.org/dnkl/foot @ 974b312b80da3a22a533bf255a5246f47cacfcc2. URL: https://codeberg.org/dnkl/foot/src/commit/974b312b80da3a22a533bf255a5246f47cacfcc2/icons/hicolor/scalable/apps/foot.svg | 2026-12-22 | unchanged |
| `logos/terminal/ghostty.svg` | Ghostty | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/ghostty.svg | 2026-12-22 | none (kept as published) |
| `logos/terminal/gnome-terminal.svg` | GNOME Terminal | Official upstream: GNOME/gnome-terminal @ 18605d5d69940fc6bf46e563bf193efadd4f7f41 (branch HEAD on 2026-12-22). URL: https://github.com/GNOME/gnome-terminal/blob/18605d5d69940fc6bf46e563bf193efadd4f7f41/data/icons/hicolor_apps_scalable_org.gnome.Terminal.svg | 2026-12-22 | unchanged |
| `logos/terminal/guake.png` | Guake | Official upstream: Guake/guake @ 0911ddfe25a0c4019d2516b90982854d192e91cd (branch HEAD on 2026-12-22). URL: https://github.com/Guake/guake/blob/0911ddfe25a0c4019d2516b90982854d192e91cd/guake/data/pixmaps/guake-128.png | 2026-12-22 | official 128px app icon PNG, unchanged |
| `logos/terminal/kitty.svg` | kitty | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/kitty.svg | 2026-12-22 | monochrome SVG filled with brand colour #000000; fill #fbfbfb (light ink variant; brand colour #000000 is invisible on dark tiles) |
| `logos/terminal/konsole.png` | Konsole | Official upstream: KDE/konsole @ cc13570be7b443297f292ab0880f4ca081f2a51f (branch HEAD on 2026-12-22). URL: https://github.com/KDE/konsole/blob/cc13570be7b443297f292ab0880f4ca081f2a51f/logo.png | 2026-12-22 | official repository logo PNG, unchanged |
| `logos/terminal/ptyxis.svg` | Ptyxis | Official upstream: gitlab.gnome.org/GNOME/ptyxis (main branch, 2026-12-22). URL: https://gitlab.gnome.org/GNOME/ptyxis/-/blob/main/data/icons/ptyxis.svg | 2026-12-22 | unchanged |
| `logos/terminal/rio.svg` | Rio | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'Rio', light ink fill #f2f2f2 |
| `logos/terminal/terminator.svg` | Terminator | Official upstream: gnome-terminator/terminator @ 9f2d0b6ccc2c0f9be10ba18f85df90acb413fc39 (branch HEAD on 2026-12-22). URL: https://github.com/gnome-terminator/terminator/blob/9f2d0b6ccc2c0f9be10ba18f85df90acb413fc39/data/icons/hicolor/scalable/apps/terminator.svg | 2026-12-22 | unchanged |
| `logos/terminal/tilix.svg` | Tilix | Official upstream: gnunn1/tilix @ 46b6a7c6b318257bba145d527cbf4a09fa9fbb43 (branch HEAD on 2026-12-22). URL: https://github.com/gnunn1/tilix/blob/46b6a7c6b318257bba145d527cbf4a09fa9fbb43/data/icons/hicolor/scalable/apps/com.gexperts.Tilix.svg | 2026-12-22 | unchanged |
| `logos/terminal/wezterm.svg` | WezTerm | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/wezterm.svg | 2026-12-22 | monochrome SVG filled with brand colour #4e49ee |
| `logos/terminal/xterm.svg` | xterm | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'xterm', light ink fill #f2f2f2 |
| `logos/terminal/yakuake.svg` | Yakuake | Official upstream: KDE/yakuake @ 5158ae618c19cd97cfeb9da170253980802dcd2f (branch HEAD on 2026-12-22). URL: https://github.com/KDE/yakuake/blob/5158ae618c19cd97cfeb9da170253980802dcd2f/data/icons/sc-apps-yakuake.svg | 2026-12-22 | unchanged |

### wm

| File | Built-in option(s) | Source | Retrieved | Processing |
| --- | --- | --- | --- | --- |
| `logos/wm/awesome.svg` | Awesome | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/awesomewm.svg | 2026-12-22 | monochrome SVG filled with brand colour #535d6c; fill lightened from #535d6c to #5c6573 for dark-tile contrast |
| `logos/wm/bspwm.svg` | bspwm | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/bspwm.svg | 2026-12-22 | monochrome SVG filled with brand colour #2e2e2e; fill lightened from #2e2e2e to #626262 for dark-tile contrast |
| `logos/wm/dwm.svg` | dwm | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/dwm.svg | 2026-12-22 | monochrome SVG filled with brand colour #1177aa |
| `logos/wm/fluxbox.svg` | Fluxbox | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'Fluxbox', light ink fill #f2f2f2 |
| `logos/wm/herbstluftwm.svg` | Herbstluftwm | Official upstream: herbstluftwm/herbstluftwm @ 9c63c5d20026c416c77e07d3bfb03740048a3d61 (branch HEAD on 2026-12-22). URL: https://github.com/herbstluftwm/herbstluftwm/blob/9c63c5d20026c416c77e07d3bfb03740048a3d61/share/herbstluftwm.svg | 2026-12-22 | unchanged (32x32 vector viewBox) |
| `logos/wm/hyprland.svg` | Hyprland | Dashboard Icons, homarr-labs/dashboard-icons commit a3b1928ca23e (2026-12-02). URL: https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23e/svg/hyprland.svg | 2026-12-22 | none (kept as published) |
| `logos/wm/i3.svg` | i3 | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/i3.svg | 2026-12-22 | monochrome SVG filled with brand colour #52c0ff |
| `logos/wm/icewm.svg` | IceWM | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'IceWM', light ink fill #f2f2f2 |
| `logos/wm/kwin.svg` | KWin | Official upstream: KDE/kwin @ 0f419ac08bd43ad73eb9ff35e9282100119c8e45. URL: https://github.com/KDE/kwin/blob/0f419ac08bd43ad73eb9ff35e9282100119c8e45/data/icons/sc-apps-kwin.svgz | 2026-12-22 | decompressed from SVGZ; XML prolog, DOCTYPE, comments and editor metadata stripped; artwork unchanged |
| `logos/wm/labwc.svg` | Labwc | Official upstream: labwc/labwc @ 907c695a543679a5bc781327ad2a775213ac5d29 (branch HEAD on 2026-12-22). URL: https://github.com/labwc/labwc/blob/907c695a543679a5bc781327ad2a775213ac5d29/data/labwc.svg | 2026-12-22 | unchanged |
| `logos/wm/leftwm.svg` | LeftWM | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'LeftWM', light ink fill #f2f2f2 |
| `logos/wm/niri.svg` | niri | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/niri.svg | 2026-12-22 | monochrome SVG filled with brand colour #d55c44 |
| `logos/wm/openbox.svg` | Openbox | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'Openbox', light ink fill #f2f2f2 |
| `logos/wm/qtile.svg` | Qtile | Official upstream: qtile/qtile @ 02a722cea8e8fbbb34ac646618c08f934f19768d (branch HEAD on 2026-12-22). URL: https://github.com/qtile/qtile/blob/02a722cea8e8fbbb34ac646618c08f934f19768d/docs/_static/qtile-logo.svg | 2026-12-22 | unchanged |
| `logos/wm/river.svg` | River | Official upstream: riverwm/river @ 2ea74a2d8263030ea6df2d774e5967ffbab72d19 (branch HEAD on 2026-12-22). URL: https://github.com/riverwm/river/blob/2ea74a2d8263030ea6df2d774e5967ffbab72d19/logo/logo.svg | 2026-12-22 | fill set to #fbfbfb for dark tiles (upstream inherits fill) |
| `logos/wm/sway.svg` | Sway | Simple Icons 16.41.0. URL: https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/sway.svg | 2026-12-22 | monochrome SVG filled with brand colour #68751c |
| `logos/wm/umbriel.svg` | Umbriel | Official asset URL: https://assets.noctalia.dev/?file=umbriel.svg (retrieved 2026-12-22) | 2026-12-22 | unchanged |
| `logos/wm/wayfire.png` | Wayfire | Official upstream: wayfirewm/wayfirewm.github.io @ 17c22791f9e855ff47d31786a07bca9e4de74aec (branch HEAD on 2026-12-22). URL: https://github.com/wayfirewm/wayfirewm.github.io/blob/17c22791f9e855ff47d31786a07bca9e4de74aec/assets/logo.png | 2026-12-22 | official site logo PNG, unchanged |
| `logos/wm/xmonad.svg` | Xmonad | Original plain text wordmark SVG created for this project (last resort: no current official standalone mark was available in an accessible upstream repository) | 2026-12-22 | original vector wordmark text 'Xmonad', light ink fill #f2f2f2 |

## Adding or changing an option

1. Put the new local logo file under the matching folder in `aboutmysetup/logos/` (SVG preferred, transparent PNG accepted). Check that it reads well on the dark tile colour.
2. Add an entry `{ id, label, aliases, logo }` to the right catalog in `aboutmysetup/catalog.js`. `aliases` drive both exact matching and search filtering.
3. Record the source URL, retrieval date, version or commit, and any processing in this file.
4. Never hotlink a logo at runtime, never point an option at a missing file, and never reuse another brand's mark. If no official mark exists, an original plain text wordmark SVG is acceptable only when documented here.
5. Re-run the project test page (or the contact-sheet check) to confirm every logo loads without console errors.
