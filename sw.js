/* Linux Gamer Life - offline shell and installability. */
// Bump CACHE when you need to force a fresh offline cache.
const CACHE = "lgl-v67";

const CORE = [
  "/",
  "/index.html",
  "/about.html",
  "/videos.html",
  "/community.html",
  "/projects.html",
  "/toolkit.html",
  "/aboutmysetup.html",
  "/launchcommands.html",
  "/mysetup.html",
  "/ai.html",
  "/404.html",
  "/manifest.json",
  "/assets/css/site.css",
  "/assets/css/desk.css",
  "/assets/css/launch-options.css",
  "/aboutmysetup/aboutmysetup.css",
  "/assets/js/theme.js",
  "/assets/js/desk.js",
  "/assets/js/nav.js",
  "/assets/js/jokes.js",
  "/assets/js/launch-options.js",
  "/assets/js/panels.js",
  "/assets/js/terminal.js",
  "/assets/js/site-terminal.js",
  "/assets/js/site.js",
  "/aboutmysetup/catalog.js",
  "/aboutmysetup/aboutmysetup.js",
  "/data/projects.js?v=6787398471",
  "/data/stats.js?v=6787398471",
  "/data/launch-options.js",
  "/data/supporters.js?v=6787398471",
  "/assets/fonts/inter-latin.woff2",
  "/assets/fonts/inter-latin-ext.woff2",
  "/assets/fonts/jetbrains-mono-latin.woff2",
  "/assets/fonts/jetbrains-mono-latin-ext.woff2",
  "/assets/theme/monochrome/logo.svg",
  "/assets/theme/monochrome/logo.png",
  "/assets/theme/monochrome/apple-touch-icon.png",
  "/assets/theme/harry-green/logo.svg",
  "/assets/theme/harry-green/logo.png",
  "/assets/theme/harry-green/apple-touch-icon.png",
  "/assets/theme/light-pink/logo.svg",
  "/assets/theme/light-pink/logo.png",
  "/assets/theme/light-pink/apple-touch-icon.png",
  "/assets/theme/deep-blue/logo.svg",
  "/assets/theme/deep-blue/logo.png",
  "/assets/theme/deep-blue/apple-touch-icon.png",
  "/assets/theme/deep-purple/logo.svg",
  "/assets/theme/deep-purple/logo.png",
  "/assets/theme/deep-purple/apple-touch-icon.png",
  "/assets/theme/gruvbox/logo.svg",
  "/assets/theme/gruvbox/logo.png",
  "/assets/theme/gruvbox/apple-touch-icon.png",
  "/assets/theme/tokyo/logo.svg",
  "/assets/theme/tokyo/logo.png",
  "/assets/theme/tokyo/apple-touch-icon.png",
  "/assets/theme/nord/logo.svg",
  "/assets/theme/nord/logo.png",
  "/assets/theme/nord/apple-touch-icon.png",
  "/assets/theme/mocha/logo.svg",
  "/assets/theme/mocha/logo.png",
  "/assets/theme/mocha/apple-touch-icon.png",
  "/assets/theme/dracula/logo.svg",
  "/assets/theme/dracula/logo.png",
  "/assets/theme/dracula/apple-touch-icon.png",
  "/assets/theme/everforest/logo.svg",
  "/assets/theme/everforest/logo.png",
  "/assets/theme/everforest/apple-touch-icon.png",
  "/assets/theme/kanagawa/logo.svg",
  "/assets/theme/kanagawa/logo.png",
  "/assets/theme/kanagawa/apple-touch-icon.png",
  "/assets/theme/rosepine/logo.svg",
  "/assets/theme/rosepine/logo.png",
  "/assets/theme/rosepine/apple-touch-icon.png",
  "/assets/theme/solarized/logo.svg",
  "/assets/theme/solarized/logo.png",
  "/assets/theme/solarized/apple-touch-icon.png",
  "/assets/theme/onedark/logo.svg",
  "/assets/theme/onedark/logo.png",
  "/assets/theme/onedark/apple-touch-icon.png",
  "/assets/theme/monokai/logo.svg",
  "/assets/theme/monokai/logo.png",
  "/assets/theme/monokai/apple-touch-icon.png",
  "/assets/theme/halloween/logo.svg",
  "/assets/theme/halloween/logo.png",
  "/assets/theme/halloween/apple-touch-icon.png",
  "/assets/theme/cream/logo.svg",
  "/assets/theme/cream/logo.png",
  "/assets/theme/cream/apple-touch-icon.png",
  "/assets/theme/gold/logo.svg",
  "/assets/theme/gold/logo.png",
  "/assets/theme/gold/apple-touch-icon.png",
  "/assets/img/logo.svg",
  "/assets/img/logo.png",
  "/assets/img/apple-touch-icon.png",
  "/assets/img/icon-192.png",
  "/assets/img/icon-512.png",
  "/assets/img/icon-maskable-192.png",
  "/assets/img/icon-maskable-512.png",
  "/assets/img/merch/fork-it-and-fix-it.png",
  "/assets/img/videos/solus.jpg",
  "/assets/img/videos/opensuse.jpg",
  "/assets/img/videos/debian.jpg",
  "/assets/img/videos/arch.jpg",
  "/assets/img/videos/void.jpg",
  "/assets/img/videos/nixos.jpg",
  "/assets/img/videos/playtron.jpg",
  "/assets/img/videos/regataos.jpg",
  "/assets/img/videos/bazzite.jpg",
  "/assets/img/videos/pikaos.jpg",
  "/assets/img/videos/garuda.jpg",
  "/assets/img/videos/nobara.jpg",
  "/assets/img/videos/steamos.jpg",
  "/assets/img/videos/cachyos.jpg",
  "/assets/img/videos/ubuntu.jpg",
  "/assets/img/videos/wayland.jpg",
  "/aboutmysetup/logos/browser/chromium.svg",
  "/aboutmysetup/logos/browser/edge.svg",
  "/aboutmysetup/logos/browser/firefox.svg",
  "/aboutmysetup/logos/browser/floorp.svg",
  "/aboutmysetup/logos/browser/google-chrome.svg",
  "/aboutmysetup/logos/browser/helium.svg",
  "/aboutmysetup/logos/browser/librewolf.svg",
  "/aboutmysetup/logos/browser/mullvad-browser.svg",
  "/aboutmysetup/logos/browser/opera.svg",
  "/aboutmysetup/logos/browser/tor-browser.svg",
  "/aboutmysetup/logos/browser/vivaldi.svg",
  "/aboutmysetup/logos/browser/waterfox.svg",
  "/aboutmysetup/logos/browser/zen-browser.svg",
  "/aboutmysetup/logos/desktop/budgie.png",
  "/aboutmysetup/logos/desktop/cinnamon.svg",
  "/aboutmysetup/logos/desktop/cosmic.svg",
  "/aboutmysetup/logos/desktop/deepin.svg",
  "/aboutmysetup/logos/desktop/enlightenment.svg",
  "/aboutmysetup/logos/desktop/gnome.svg",
  "/aboutmysetup/logos/desktop/kde-plasma.svg",
  "/aboutmysetup/logos/desktop/kineticwe.png",
  "/aboutmysetup/logos/desktop/lxde.svg",
  "/aboutmysetup/logos/desktop/lxqt.png",
  "/aboutmysetup/logos/desktop/mate.svg",
  "/aboutmysetup/logos/desktop/pantheon.svg",
  "/aboutmysetup/logos/desktop/xfce.svg",
  "/aboutmysetup/logos/desktop-shell/caelestia-shell.svg",
  "/aboutmysetup/logos/desktop-shell/dankmaterialshell.svg",
  "/aboutmysetup/logos/desktop-shell/noctalia.svg",
  "/aboutmysetup/logos/desktop-shell/phosh.png",
  "/aboutmysetup/logos/device/android.svg",
  "/aboutmysetup/logos/device/apple.svg",
  "/aboutmysetup/logos/device/chromebook.svg",
  "/aboutmysetup/logos/device/framework.svg",
  "/aboutmysetup/logos/device/ipad.svg",
  "/aboutmysetup/logos/device/iphone.svg",
  "/aboutmysetup/logos/device/legion.svg",
  "/aboutmysetup/logos/device/linux-pc.svg",
  "/aboutmysetup/logos/device/macbook.svg",
  "/aboutmysetup/logos/device/nintendo.svg",
  "/aboutmysetup/logos/device/playstation.svg",
  "/aboutmysetup/logos/device/raspberry-pi.svg",
  "/aboutmysetup/logos/device/rog-ally.svg",
  "/aboutmysetup/logos/device/steam-deck.svg",
  "/aboutmysetup/logos/device/thinkpad.svg",
  "/aboutmysetup/logos/device/windows-pc.svg",
  "/aboutmysetup/logos/device/xbox.svg",
  "/aboutmysetup/logos/distros/alpine.svg",
  "/aboutmysetup/logos/distros/arch.svg",
  "/aboutmysetup/logos/distros/artix.svg",
  "/aboutmysetup/logos/distros/bazzite.svg",
  "/aboutmysetup/logos/distros/cachyos.svg",
  "/aboutmysetup/logos/distros/debian.svg",
  "/aboutmysetup/logos/distros/deepin.svg",
  "/aboutmysetup/logos/distros/elementary-os.svg",
  "/aboutmysetup/logos/distros/endeavouros.svg",
  "/aboutmysetup/logos/distros/fedora.svg",
  "/aboutmysetup/logos/distros/garuda-linux.svg",
  "/aboutmysetup/logos/distros/gentoo.svg",
  "/aboutmysetup/logos/distros/kali-linux.svg",
  "/aboutmysetup/logos/distros/kde-neon.svg",
  "/aboutmysetup/logos/distros/linux-mint.svg",
  "/aboutmysetup/logos/distros/manjaro.svg",
  "/aboutmysetup/logos/distros/mx-linux.svg",
  "/aboutmysetup/logos/distros/nixos.svg",
  "/aboutmysetup/logos/distros/nobara.svg",
  "/aboutmysetup/logos/distros/omarchy.svg",
  "/aboutmysetup/logos/distros/opensuse.svg",
  "/aboutmysetup/logos/distros/parrot-os.svg",
  "/aboutmysetup/logos/distros/pop-os.svg",
  "/aboutmysetup/logos/distros/raspberry-pi-os.svg",
  "/aboutmysetup/logos/distros/slackware.svg",
  "/aboutmysetup/logos/distros/solus.svg",
  "/aboutmysetup/logos/distros/steamos.svg",
  "/aboutmysetup/logos/distros/tails.svg",
  "/aboutmysetup/logos/distros/ubuntu.svg",
  "/aboutmysetup/logos/distros/void.svg",
  "/aboutmysetup/logos/distros/wildos.svg",
  "/aboutmysetup/logos/distros/zorin-os.svg",
  "/aboutmysetup/logos/editor/emacs.svg",
  "/aboutmysetup/logos/editor/geany.svg",
  "/aboutmysetup/logos/editor/helix.svg",
  "/aboutmysetup/logos/editor/kakoune.svg",
  "/aboutmysetup/logos/editor/kate.svg",
  "/aboutmysetup/logos/editor/lapce.svg",
  "/aboutmysetup/logos/editor/lgl-text-editor.png",
  "/aboutmysetup/logos/editor/micro.svg",
  "/aboutmysetup/logos/editor/nano.svg",
  "/aboutmysetup/logos/editor/neovim.svg",
  "/aboutmysetup/logos/editor/sublime-text.svg",
  "/aboutmysetup/logos/editor/vim.svg",
  "/aboutmysetup/logos/editor/vscode.svg",
  "/aboutmysetup/logos/editor/vscodium.svg",
  "/aboutmysetup/logos/editor/zed.svg",
  "/aboutmysetup/logos/file-manager/dolphin.svg",
  "/aboutmysetup/logos/file-manager/doublecmd.svg",
  "/aboutmysetup/logos/file-manager/gnome-files.svg",
  "/aboutmysetup/logos/file-manager/krusader.svg",
  "/aboutmysetup/logos/file-manager/lf.svg",
  "/aboutmysetup/logos/file-manager/luciole.svg",
  "/aboutmysetup/logos/file-manager/midnight-commander.svg",
  "/aboutmysetup/logos/file-manager/nemo.svg",
  "/aboutmysetup/logos/file-manager/pcmanfm.svg",
  "/aboutmysetup/logos/file-manager/ranger.svg",
  "/aboutmysetup/logos/file-manager/thunar.svg",
  "/aboutmysetup/logos/file-manager/vifm.svg",
  "/aboutmysetup/logos/file-manager/yazi.png",
  "/aboutmysetup/logos/init/dinit.png",
  "/aboutmysetup/logos/init/openrc.png",
  "/aboutmysetup/logos/init/runit.svg",
  "/aboutmysetup/logos/init/s6.svg",
  "/aboutmysetup/logos/init/systemd.svg",
  "/aboutmysetup/logos/init/sysvinit.svg",
  "/aboutmysetup/logos/phone-os/calyxos.svg",
  "/aboutmysetup/logos/phone-os/e-os.svg",
  "/aboutmysetup/logos/phone-os/grapheneos.svg",
  "/aboutmysetup/logos/phone-os/harmonyos.svg",
  "/aboutmysetup/logos/phone-os/ios.svg",
  "/aboutmysetup/logos/phone-os/kaios.svg",
  "/aboutmysetup/logos/phone-os/lineageos.svg",
  "/aboutmysetup/logos/phone-os/postmarketos.svg",
  "/aboutmysetup/logos/phone-os/sailfish-os.svg",
  "/aboutmysetup/logos/shell/bash.svg",
  "/aboutmysetup/logos/shell/dash.svg",
  "/aboutmysetup/logos/shell/elvish.svg",
  "/aboutmysetup/logos/shell/fish.svg",
  "/aboutmysetup/logos/shell/ksh.svg",
  "/aboutmysetup/logos/shell/nushell.svg",
  "/aboutmysetup/logos/shell/oils.svg",
  "/aboutmysetup/logos/shell/powershell.svg",
  "/aboutmysetup/logos/shell/sh.svg",
  "/aboutmysetup/logos/shell/tcsh.svg",
  "/aboutmysetup/logos/shell/zsh.svg",
  "/aboutmysetup/logos/terminal/alacritty.svg",
  "/aboutmysetup/logos/terminal/black-box.svg",
  "/aboutmysetup/logos/terminal/foot.svg",
  "/aboutmysetup/logos/terminal/ghostty.svg",
  "/aboutmysetup/logos/terminal/gnome-terminal.svg",
  "/aboutmysetup/logos/terminal/guake.png",
  "/aboutmysetup/logos/terminal/kitty.svg",
  "/aboutmysetup/logos/terminal/konsole.png",
  "/aboutmysetup/logos/terminal/ptyxis.svg",
  "/aboutmysetup/logos/terminal/rio.svg",
  "/aboutmysetup/logos/terminal/terminator.svg",
  "/aboutmysetup/logos/terminal/tilix.svg",
  "/aboutmysetup/logos/terminal/wezterm.svg",
  "/aboutmysetup/logos/terminal/xterm.svg",
  "/aboutmysetup/logos/terminal/yakuake.svg",
  "/aboutmysetup/logos/wm/awesome.svg",
  "/aboutmysetup/logos/wm/bspwm.svg",
  "/aboutmysetup/logos/wm/dwm.svg",
  "/aboutmysetup/logos/wm/fluxbox.svg",
  "/aboutmysetup/logos/wm/herbstluftwm.svg",
  "/aboutmysetup/logos/wm/hyprland.svg",
  "/aboutmysetup/logos/wm/i3.svg",
  "/aboutmysetup/logos/wm/icewm.svg",
  "/aboutmysetup/logos/wm/kwin.svg",
  "/aboutmysetup/logos/wm/labwc.svg",
  "/aboutmysetup/logos/wm/leftwm.svg",
  "/aboutmysetup/logos/wm/niri.svg",
  "/aboutmysetup/logos/wm/openbox.svg",
  "/aboutmysetup/logos/wm/qtile.svg",
  "/aboutmysetup/logos/wm/river.svg",
  "/aboutmysetup/logos/wm/sway.svg",
  "/aboutmysetup/logos/wm/umbriel.svg",
  "/aboutmysetup/logos/wm/wayfire.png",
  "/aboutmysetup/logos/wm/xmonad.svg"
];

// A 200 with an empty body (or a failed fetch) must never reach the cache.
function isUsable(response) {
  if (!response || response.status !== 200) return false;
  return response.headers.get("content-length") !== "0";
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        Promise.all(
          CORE.map((url) =>
            fetch(url, { cache: "reload" })
              .then((response) => (isUsable(response) ? cache.put(url, response) : undefined))
              .catch(() => undefined)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/sw.js")) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (isUsable(response)) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(request).then((cached) => {
          if (isUsable(cached)) return cached;
          if (request.mode === "navigate") {
            return caches
              .match("/index.html")
              .then((fallback) => (isUsable(fallback) ? fallback : Response.error()));
          }
          return Response.error();
        })
      )
  );
});
