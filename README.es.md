# Tauri-react-template

**Plantilla multi-plataforma Tauri v2 + React 19** — un solo código, ventanas nativas en macOS, Windows, Linux, iOS y Android, con docs bilingües (EN/ES) y contrato para agentes.

[![Tauri 2](https://img.shields.io/badge/tauri-2-FFC131?logo=tauri&logoColor=white)](https://tauri.app)
[![React 19](https://img.shields.io/badge/react-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Node 24](https://img.shields.io/badge/node-%3E%3D24-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![pnpm 10](https://img.shields.io/badge/pnpm-%3E%3D10-F69220?logo=pnpm&logoColor=white)](https://pnpm.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> 🌐 **Idioma:** **Español** | [English](README.md)

[Resumen](#-resumen) • [Características](#-características) • [Requisitos](#-requisitos) • [Inicio rápido](#-inicio-rápido) • [Modelo de ventana](#-modelo-de-ventana) • [Configuración](#-configuración) • [Targets Make](#-targets-make) • [Verificación](#-verificación) • [Seguridad](#-seguridad) • [Solución de problemas](#-solución-de-problemas) • [Roadmap](#-roadmap) • [Documentación](#-documentación) • [Docs](docs/es/README.md)

---

## Tabla de contenidos

1. [Resumen](#-resumen)
2. [Características](#-características)
3. [Requisitos](#-requisitos)
4. [Qué puedes compilar por SO](#-qué-puedes-compilar-por-so)
5. [Inicio rápido](#-inicio-rápido)
6. [Estructura del proyecto](#-estructura-del-proyecto)
7. [Modelo de ventana](#-modelo-de-ventana)
8. [Configuración](#-configuración)
9. [Targets Make](#-targets-make)
10. [Flujo de desarrollo](#-flujo-de-desarrollo)
11. [Verificación](#-verificación)
12. [Datos y persistencia](#-datos-y-persistencia)
13. [Seguridad](#-seguridad)
14. [Solución de problemas](#-solución-de-problemas)
15. [Roadmap](#-roadmap)
16. [Documentación](#-documentación)
17. [Contribuir](#-contribuir)
18. [Licencia](#-licencia)
19. [Agradecimientos](#-agradecimientos)
20. [Enlaces](#-enlaces)

---

## 🔭 Resumen

Plantilla pública para publicar una **app desktop + móvil con sensación nativa** desde un solo código React. Cada ventana se dibuja por SO (traffic lights Overlay en macOS, frameless + Snap Layouts en Windows, frameless en Linux, target Xcode unificado iOS/macOS, emulador Android), con la matriz completa cubierta por docs, checks y scripts.

|                           |                                                                                |
| ------------------------- | ------------------------------------------------------------------------------ |
| 🖥️ **Cinco targets**      | macOS, Windows, Linux, iOS, Android desde un solo código                       |
| 📐 **Chrome nativo**      | Titlebar de 44px dibujada por la app en Win/Linux, lights Overlay en macOS     |
| 🌐 **Bilingüe**           | UI (i18next EN/ES) + `docs/en` + `docs/es` espejados + regla de paridad        |
| 🤖 **Lista para agentes** | Contrato `AGENTS.md`: invariantes, checklist de paridad, gates de verificación |
| 🧰 **Con herramientas**   | Dev con Make, caja Linux por SSH, script de regen de Xcode, CI semanal         |

---

## ✨ Características

- **React 19.3 + Vite 8.4 + TypeScript 7.0 (estricto)**, Tailwind v4.3, Biome 2.6, Vitest 5 + Testing Library, monorepo Turborepo 2.11 (`apps/*`, `packages/*`).
- **Design system** (`packages/ui`): 45 componentes shadcn + liquid-glass einui (`glass-*`), tokens OKLCH, Inter Variable.
- **i18n**: `i18next` + detector de navegador + caché `localStorage`, `en.json`/`es.json`, el toggle del header sincroniza `document.documentElement.lang`.
- **Semántica HTML5**: landmarks, skip link, nav etiquetada — con tests (`App.test.tsx`).
- **Backend Tauri v2**: comandos `greet` / `platform_info` / `start_window_resize` / `window_effects_set`, `plugin-opener`, `prevent-default` (`Flags::debug()`).
- **Efecto cristal**: toggle de translucidez nativa (vibrancy en macOS, Mica en Windows), independiente de las glass cards; forzado a OFF en Linux.
- **Target Xcode unificado iOS + macOS** (`tauri-react-template_Apple`): configs debug / release, auto-inyección de `DEVELOPMENT_TEAM`, CLI 2.13.0 vendoreada + retoques documentados (`.claude/skills/tauri-cli-rebase/references/mods.md`).

---

## 📦 Requisitos

| Dependencia                      | Versión                                 | Instalación                                                  | Requerida                |
| -------------------------------- | --------------------------------------- | ------------------------------------------------------------ | ------------------------ |
| **Node.js**                      | ≥ 24                                    | `nvm use` / nodejs.org                                       | ✅                       |
| **pnpm**                         | ≥ 10                                    | `corepack enable && corepack prepare pnpm@latest --activate` | ✅                       |
| **Rust**                         | estable 1.92+                           | `rustup` (o `rust` de Homebrew)                              | ✅                       |
| **targets rustup**               | triples iOS/Android                     | `rustup show` (`rust-toolchain.toml`)                        | ◻️ solo móvil            |
| **Xcode**                        | 26+                                     | App Store                                                    | ◻️ builds iOS/macOS      |
| **cargo-tauri (CLI vendoreado)** | 2.13.0                                  | `make install-tauri-cli`                                     | ◻️ gen Xcode/Android     |
| **Android SDK**                  | cmdline-tools + emulator + imagen arm64 | Android Studio                                               | ◻️ solo Android          |
| **cargo-xwin + LLVM**            | latest                                  | `cargo install cargo-xwin --locked`, `brew install llvm lld` | ◻️ cross-compile Windows |
| **Docker**                       | Desktop 4.x                             | —                                                            | ◻️ solo caja Linux       |
| **cargo-tauri 2.13.0**           | vendoreado + retoques                   | `make install-tauri-cli`                                     | ◻️ flujos iOS            |

> Nota solo-Windows: el bundler MSI/WiX y la firma del instalador necesitan un host Windows; desde macOS/Linux usa `--bundles nsis`.

## 🔀 Qué puedes compilar por SO

El SO desde el que desarrollas decide qué puedes distribuir — el webview y los bundlers
son por plataforma, y **iOS requiere Xcode (solo macOS)**. Es decir:

| Compilas en → produces    | macOS     | Windows                 | Linux         | **iOS**                | **Android** |
| ------------------------- | --------- | ----------------------- | ------------- | ---------------------- | ----------- |
| **macOS** (Apple Silicon) | ✅ nativo | ⚠️ cross (`cargo-xwin`) | ❌ caja Linux | ✅ solo en macOS       | ✅          |
| **Windows**               | ❌        | ✅ nativo               | ❌            | ❌ sin iOS (sin Xcode) | ✅          |
| **Linux**                 | ❌        | ⚠️ cross (`cargo-xwin`) | ✅ nativo     | ❌ sin iOS (sin Xcode) | ✅          |

- Solo **macOS** compila iOS (Xcode); Windows/Linux no pueden.
- **macOS** y **Linux** desktop se compilan solo en su propio SO; un dev de macOS usa la
  caja Linux para los bundles Linux (`make build-linux` / `make linux-release` — la skill `linux-build`).
- **Android** se compila en los tres (SDK/NDK/JDK de Android Studio).
- **Windows** se cross-compila desde macOS/Linux vía `cargo-xwin` (`scripts/build-windows.sh`);
  el MSI y la firma del instalador quedan solo-Windows.

Ver [`docs/es/getting-started.md`](docs/es/getting-started.md) para la matriz completa.

---

## 🚀 Inicio rápido

**Usa esta plantilla** (recomendado): GitHub genera un repositorio nuevo
con los ficheros actuales y un historial limpio —
[`Use this template`](https://github.com/new?template_owner=YanxReal&template_name=Tauri-react-template).
Clonar también funciona:

```bash
# 0. Toolchain
node --version   # v26.x
pnpm --version   # 10.x
rustc --version  # 1.92+

# 1. Clonar + instalar
git clone https://github.com/YanxReal/Tauri-react-template.git
cd Tauri-react-template
pnpm install
# Done en ~1m (581 paquetes) + hook `husky` de prepare

# 2. Solo web (Vite :1420 + HMR :1421)
pnpm dev:web     # o: pnpm --filter web dev

# 3. App desktop (necesita Rust)
make dev          # o: pnpm tauri:dev

# 4. Checks (todos tienen que pasar)
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

Los flujos iOS / Android / caja Linux están en [Modelo de ventana](#-modelo-de-ventana), [Targets Make](#-targets-make) y [`docs/es/scripts.md`](docs/es/scripts.md).

## 🔁 Mantente sincronizado con el template

Cuando este template saque una versión nueva, actualiza tu app **sin romper tu código, tus renombres ni tus customizaciones** con la skill `template-update` incluida (formato Anthropic Agent Skills — funciona en Claude Code, OpenAI Codex y OpenCode):

```bash
make install-skills                # instala todas las agent skills del proyecto
make install-skills SKILLS_GLOBAL=1  # igual, para todos tus proyectos
```

La versión en la que estás se guarda en `TEMPLATE_VERSION` en la raíz del repo. El protocolo de actualización segura (snapshot → clasifica template-owned vs user-owned → consentimiento → aplica → verifica invariantes + identificadores → gates en verde antes de subir) está documentado en `.claude/skills/template-update/SKILL.md`; la semántica de propiedad en `.claude/skills/template-update/references/ownership.md`.

---

## 📁 Estructura del proyecto

```
.
├── apps/web                 # App Vite React (HTML semántico, i18n)
│   ├── index.html           # meta, OG, theme-color
│   └── src/
│       ├── App.tsx          # header/main/section/footer + i18n
│       ├── i18n/            # en.json / es.json
│       ├── components/layout/{header,hero,features,footer}.tsx
│       └── test/setup.ts
├── packages/ui              # design system (shadcn + glass-*)
│   └── src/{components,lib,styles/globals.css}
├── src-tauri/               # Backend Tauri v2 (Rust)
│   ├── src/lib.rs           # comandos + setup por SO
│   ├── capabilities/        # default.json + windows.json
│   ├── tauri.conf.json      # base (se fusiona con tauri.{os}.conf.json)
│   ├── vendor/              # tauri-cli 2.13.0 + templates (ver .claude/skills/tauri-cli-rebase/references/mods.md)
│   └── Info.plist           # plantilla para macOS + iOS
├── scripts/                 # Xcode/, Android/, build-windows.sh, ...
├── docs/en + docs/es        # docs espejadas (regla de paridad)
├── .claude/skills/linux-build  # builds Linux por SSH (skill) + script
├── .claude/skills/tauri-cli-rebase  # skill de rebase del CLI vendoreado + spec
├── AGENTS.md                # contrato para agentes
├── biome.json               # formateador + linter (sin ESLint)
├── turbo.json               # pipeline
├── TEMPLATE_VERSION         # release del template en la que está esta app
├── branding.json            # fuente única de verdad de identidad (make rebrand)
└── .claude/skills/          # agent skills (template-update) — Claude/Codex/OpenCode
```

`src-tauri/gen/` es autogen (gitignored) — no lo edites nunca; edita la plantilla.

---

## 🪟 Modelo de ventana

Una única titlebar de 44px dibujada por la app (banda de arrastre + caption buttons) en Win/Linux; chrome nativo en el resto:

| SO          | Marco                                   | Esquinas                 | Resize                                                | Notas                                       |
| ----------- | --------------------------------------- | ------------------------ | ----------------------------------------------------- | ------------------------------------------- |
| **macOS**   | `titleBarStyle: Overlay`, `hiddenTitle` | nativas                  | nativo + fix HuLa de 3 mecanismos para traffic lights | banda de 52px, dots en `17.5/39.5/61.5`     |
| **Windows** | frameless + `tauri-plugin-decorum`      | `DWMWCP_ROUND`           | nativo (`WM_NCHITTEST`)                               | Snap Layouts al hover de maximizar (620 ms) |
| **Linux**   | frameless, opaco                        | **cuadradas por diseño** | borde de 8px de la app → `begin_resize_drag`          | glass OFF (veto WebKitGTK)                  |
| **iOS**     | target unificado `_Apple`               | —                        | —                                                     | sim con `cargo tauri`, físico con `--host`  |
| **Android** | emulador AVD                            | —                        | —                                                     | `make dev-android-emulator`                 |

Detalle: [`docs/es/native-feel.md`](docs/es/native-feel.md) · [`docs/es/mobile.md`](docs/es/mobile.md) · [`docs/es/tauri.md`](docs/es/tauri.md)

---

## ⚙️ Configuración

Todo vive en env / vars de `Makefile` / ficheros estilo `.env` (nada hardcodeado):

| Variable                                                               | Default                                          | Descripción                                                                                      |
| ---------------------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `DEVELOPMENT_TEAM` / `scripts/.team-id`                                | — (manual en Xcode)                              | team de firma iOS, inyectado al regenerar                                                        |
| `CARGO_TAURI`                                                          | `cargo-tauri` vendoreado (`~/.cargo/bin`)        | CLI para init/build móvil (vía `make install-tauri-cli`)                                         |
| `IOS_DEVICE`                                                           | `iPhone 18 Pro`                                  | selector de simulador/dispositivo                                                                |
| `IOS_DEV_HOST`                                                         | autodetección link-local                         | host dev para iPhone físico (USB)                                                                |
| `ANDROID_AVD` / `ANDROID_DEVICE`                                       | `Resizable_Experimental`                         | emulador + device objetivo (nombre adb/AVD)                                                      |
| `ANDROID_HOME`                                                         | `~/Library/Android/sdk`                          | ubicación del SDK                                                                                |
| `LINUX_BUILD_REMOTE` / `LINUX_BUILD_DIR`                               | `ubuntu-arm` / `/workspace/Tauri-react-template` | caja Linux de build por SSH ([Ubuntu-arm-docker](https://github.com/YanxReal/Ubuntu-arm-docker)) |
| `APPLE_SIGNING_IDENTITY` / `src-tauri/keys/macos-signing-identity.txt` | — (opcional)                                     | identidad estable de firma macOS                                                                 |

> Tras editar, los flujos son por target (`make restart`, scripts de regen); en runtime solo se leen claves `localStorage` de tema/i18n.

---

## 🛠️ Targets Make

```bash
make dev                  # tauri dev (desktop)
make dev:web              # pnpm --filter web dev
make dev:ios              # pnpm tauri ios dev "iPhone 18 Pro" (simulador)
make dev-ios-physical     # cargo tauri ios dev + --host (iPhone USB)
make dev-android-emulator # arranca AVD + pnpm tauri android dev
make gen-apple            # regen src-tauri/gen/apple (Xcode, branding-aware)
make gen-android          # regen src-tauri/gen/android (branding-aware)
make build-windows        # cross-compile Windows (cargo-xwin), debug
make install-tauri-cli    # compila vendor/tauri-cli → ~/.cargo/bin/cargo-tauri
make install-skills       # instala todas las agent skills del proyecto
make rebrand              # propaga la identidad de branding.json a todos lados
make lint / make build    # alias
make help / make doctor   # lista comandos / revisa toolchain
```

---

## 🔧 Flujo de desarrollo

```tsx
// i18n — nunca hardcodees strings visibles
const { t, i18n } = useTranslation()
t("hero.title") // EN/ES auto
await i18n.changeLanguage("es")
```

```bash
# shadcn (caen en packages/ui/src/components)
pnpm dlx shadcn@latest add button -c apps/web
```

```tsx
import { Button } from "@workspace/ui/components/button"
```

```bash
# Plugin Tauri: paquete JS + dep Cargo + capability
pnpm --filter web add @tauri-apps/plugin-xxx
# luego: tauri-plugin-xxx = "2" en Cargo.toml + JSON de capabilities
```

---

## ✅ Verificación

```bash
pnpm typecheck && pnpm lint && pnpm test && pnpm build
cargo check --manifest-path src-tauri/Cargo.toml
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

Y testear **scroll + click + no-zoom** en un bundle real por SO (`pnpm tauri:build`, `make build-linux` / `make linux-release` — Linux vía la skill `linux-build` —, `scripts/build-windows.sh`) — matriz completa: [`docs/es/testing.md`](docs/es/testing.md). Un CI semanal programado (`.github/workflows/ci.yml`, lunes 18:00 UTC + dispatch manual) corre los gates JS+Rust vía `make ci-frontend` / `make ci-rust`; los gates también corren en local — ver Verificación arriba.

---

## 💾 Datos y persistencia

| Ruta                                                               | Tipo                 | Propósito                                                                                                                    |
| ------------------------------------------------------------------ | -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `src-tauri/gen/`                                                   | autogen (gitignored) | proyectos Xcode/Android — regenerable, no editar                                                                             |
| `src-tauri/target/`                                                | build (gitignored)   | salida de cargo (incl. `target/tauri-cli/`)                                                                                  |
| `node_modules/`, `dist/`                                           | build (gitignored)   | deps + bundles                                                                                                               |
| `dist-linux/`                                                      | traído (gitignored)  | bundles copiados de vuelta desde la caja Linux                                                                               |
| `scripts/.team-id`                                                 | local (gitignored)   | Team ID persistente de Apple                                                                                                 |
| volúmenes Docker `tauri-*`                                         | volúmenes con nombre | cachés cargo/pnpm de la caja Linux mínima                                                                                    |
| [Ubuntu-arm-docker](https://github.com/YanxReal/Ubuntu-arm-docker) | repo aparte          | caja Linux actual (Ubuntu 26.04 + Cinnamon 6.4 en X11/Xvfb, toolchain Tauri) — proyecto en `/workspace/Tauri-react-template` |

Los volúmenes de la caja viven en el compose de Ubuntu-arm-docker (`admin-home`, `ssh-host-keys`); este repo no tiene target destroy.

---

## 🔐 Seguridad

> Pensada como **punto de partida público** — los defaults favorecen la velocidad local.

- **CSP**: una sola política estricta `default-src 'self'` en **los cuatro targets** (base + por-SO fusionados): solo IPC de Tauri en `connect-src`.
- **`prevent-default`**: `Flags::debug()` conserva menú contextual/devtools/reload en **debug** y bloquea todo (Ctrl+P/S, zoom, menú nativo) en **release**. Verifica testear el perfil release.
- **Puertos**: los dev servers escuchan en todas las interfaces (`host: true`, necesario para el reload iOS por LAN) — `1420` (Vite) + `1421` (HMR). No los expongas más allá de tu LAN.
- **Firma**: Team ID e identidad macOS viven en ficheros gitignored, nunca en el repo.
- **Cajas dev**: passwords VNC/SSH por defecto (`dev`/`admin`) son conveniencias locales tras `127.0.0.1` — cámbialos + usa claves SSH para lo que salga de localhost.

---

## 🆘 Solución de problemas

| Síntoma                                  | Arreglo                                                                                    |
| ---------------------------------------- | ------------------------------------------------------------------------------------------ |
| Terminal garbled (`35;22;36M`)           | Usa `make dev` (Vite directo, sin TUI de Turbo); `reset` para recuperar                    |
| Traffic lights saltan en resize          | Revisa el trío HuLa (`lib.rs:205/331` + poll 60 fps) + config Overlay                      |
| Sin caption buttons / Snap Layouts (Win) | Revisa resolve de `platform` + permisos `default.json` + permiso decorum en `windows.json` |
| Glitches amarillos / RAM en Linux        | El glass sigue en OFF (veto); mantén `WEBKIT_DISABLE_DMABUF_RENDERER=1`                    |
| Puerto 1420 ocupado                      | Mata el Vite suelto antes de un build dev                                                  |
| Falla `pnpm install`                     | Node ≥ 24 + pnpm ≥ 10 (`package.json:engines`)                                             |
| iOS `EBADARCH` / mismatch de arch        | `make install-tauri-cli` y luego `cargo tauri` (no `pnpm tauri`)                           |

Tabla completa: [`docs/es/troubleshooting.md`](docs/es/troubleshooting.md)

---

## 🗺️ Roadmap

Este roadmap solo anuncia **valor futuro para la plantilla** — nada de backlog
operativo. Habla de lo que el _punto de partida_ de tu proyecto ofrecerá a
continuación. Lo ya entregado vive en el changelog.

### Fase A — Listos para v3 (ahora → Tauri v3 estable)

Tauri v3 está en alpha (`3.0.0-alpha.x`, sept 2026): GTK4/WebKitGTK 6.0 en
Linux, runtimes de webview intercambiables (wry / CEF), MSRV 1.95 + edition
2024, updater y ACL modernos. Todo esto mantiene la plantilla por delante del
salto en lugar de perseguirlo:

- **Dos líneas de release**: `main` sigue en v2 estable y una rama
  `v3-preview` persigue las alphas/betas de v3 para que la migración se
  ejercite continuamente (el contenedor + VMs ya verifican cada recarga).
- **Plan Linux GTK4 documentado de antemano**: ventana frameless, banda de
  resize, bridge de tema y glass fallback rediseñados para GTK4/WebKitGTK 6.0
  antes del salto a estable.
- **Actualización automática hoy en v2**: `tauri-plugin-updater` integrado con docs de
  firma (macOS/Linux/Windows) — los adoptantes publican updates desde el día
  uno.

### Fase B — Adopción de Tauri v3 (cuando sea estable)

El ítem estrella. La plantilla migra a v3 como un único cambio coherente:

- Migración completa en un commit: crates de runtime (`tauri-runtime-wry`),
  MSRV 1.95 / edition 2024, nueva ACL, updater moderno, devtools por runtime.
- **Reescritura Linux GTK4** completada y verificada en el contenedor + sesiones
  Wayland reales.
- **Perfil CEF opcional** (`make init --runtime cef`): la misma renderización
  Chromium en todos los desktops para UIs complejas, empaquetado con el flujo
  de rebase del CLI vendoreado.
- CLI vendoreado v3 + skill `tauri-cli-rebase` actualizada, matriz 5-SO
  re-verificada en bundles reales.

### Fase C — Más allá de v3

- Sitio de docs bilingüe (estático, desde `docs/en` + `docs/es`) e instalador
  de scaffolding (`pnpm create tauri-react-template`).
- Runbooks de publicación en stores con las APIs de release (App Store
  Connect, Google Play, MSIX).
- **Plantilla lista para IA**: agent skills + MCP para que cualquier agente de IA
  clone, rebrandee y publique la plantilla sin fricción.

## 📚 Documentación

Las guías completas están en [`docs/es/`](docs/es/README.md) (espejo: [`docs/en/`](docs/en/README.md)) — mismas páginas, mismo orden, ambos idiomas:

| Doc                                                 | Audiencia             | Contenido                                          |
| --------------------------------------------------- | --------------------- | -------------------------------------------------- |
| [Primeros pasos](docs/es/getting-started.md)        | Todos                 | Requisitos, instalación, primera ejecución, builds |
| [Arquitectura](docs/es/architecture.md)             | Nuevos contribuidores | Mapa del monorepo, entry points, capas de config   |
| [Frontend](docs/es/frontend.md)                     | Devs web              | App shell, providers, shadcn, convenciones         |
| [Backend Tauri](docs/es/tauri.md)                   | Devs Rust             | Comandos, setup por SO, plugins                    |
| [Estilos](docs/es/styling.md)                       | Devs web              | Tokens, modo oscuro, shell, sistema glass          |
| [i18n](docs/es/i18n.md)                             | Devs web              | Locales, toggle, añadir idiomas                    |
| [Móvil](docs/es/mobile.md)                          | Devs iOS/Android      | Target Xcode, configs, emulador                    |
| [Sensación nativa](docs/es/native-feel.md)          | Trabajo de ventana    | Chrome por SO, guards, vibrancy, scrollbars        |
| [Scripts](docs/es/scripts.md)                       | Todos                 | `package.json`, Makefile, scripts de build, CI     |
| [Testing](docs/es/testing.md)                       | Todos                 | Unitarios, Rust, matriz manual por SO              |
| [Solución de problemas](docs/es/troubleshooting.md) | ¿Atascado?            | Tablas síntoma → arreglo                           |
| [Contribuir](docs/es/contributing.md)               | Contribuidores        | Convenciones, paridad, gates                       |
| [Changelog](docs/es/changelog.md)                   | Curiosos              | Evolución completa, commit a commit                |

Regla de paridad: cada página `es/` tiene su espejo `en/` idéntico en estructura (`AGENTS.md` §3).

---

## 🤝 Contribuir

```bash
git checkout -b feat/mi-cambio
# código + docs/en + docs/es espejadas (regla de paridad — ver AGENTS.md §3)
pnpm typecheck && pnpm lint && pnpm test && pnpm build
cargo check --manifest-path src-tauri/Cargo.toml
# abre PR con el checklist de paridad
```

Reglas que importan: **paridad bilingüe de docs** (cada cambio `en/` necesita su espejo `es/`), **no editar `src-tauri/gen/`**, **invariantes multiplataforma** (`AGENTS.md` §4.3). Los gates corren semanal en CI + en local.

---

## 📄 Licencia

MIT © Tauri-react-template — ver [LICENSE](LICENSE).

---

## 🙏 Agradecimientos

- [Tauri](https://tauri.app/) + [wry](https://github.com/tauri-apps/wry)/[tao](https://github.com/tauri-apps/tao) por el runtime del webview
- [shadcn/ui](https://ui.shadcn.com) + [einui](https://ui.eindev.ir) por el design system
- [decorum](https://github.com/clearlysid/tauri-plugin-decorum) por la titlebar overlay de Windows

---

## 🔗 Enlaces

- **Repo:** https://github.com/YanxReal/Tauri-react-template
- **Docs:** [`docs/en/README.md`](docs/en/README.md) · [`docs/es/README.md`](docs/es/README.md) · [router](docs/README.md)
- **Tauri v2:** https://tauri.app · **Vite:** https://vite.dev · **Tailwind:** https://tailwindcss.com · **Biome:** https://biomejs.dev
