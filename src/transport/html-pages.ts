import type { ApifyTokenStatus } from "../store/apify-token-repo.js";
import type { MetaTokenSummary } from "../store/meta-token-repo.js";
import { escapeHtml } from "../utils/html.js";

/** Orkestria brand assets (served from the SaaS app). */
export const ORKESTRIA_LOGO_URL = "https://orkestria.top/brand/orkestria-logo.png";
export const ORKESTRIA_MARK_URL = "https://orkestria.top/brand/orkestria-mark.png";

/**
 * CSP for branded HTML pages: inline CSS + Google Fonts + Orkestria logo.
 * Callers may append extra form-action origins (OAuth redirect).
 */
export const ORKESTRIA_HTML_CSP =
  "default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com data:; img-src https://orkestria.top; connect-src https://fonts.googleapis.com https://fonts.gstatic.com https://orkestria.top; form-action 'self'; base-uri 'none'; frame-ancestors 'none'";

export function pageHead(title: string, extraStyles = ""): string {
  return `<meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <title>${title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap" rel="stylesheet" />
  <style>
${PAGE_STYLES}
${extraStyles}
  </style>`;
}

export function brandHeader(): string {
  return `<div class="brand">
      <img class="brand-logo" src="${ORKESTRIA_LOGO_URL}" alt="Orkestria" width="148" height="36" />
      <p class="brand-tag">Publicité Meta, pilotée pour vous</p>
    </div>`;
}

export function brandFooter(): string {
  return `<p class="footer">Connexion sécurisée · <a href="https://orkestria.top" rel="noopener noreferrer">orkestria.top</a></p>`;
}

/**
 * Shared by the consent page and the connections page so the two surfaces stay
 * visually identical. Orkestria light theme (Sora / Manrope / #ff6c02).
 */
export const PAGE_STYLES = `    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:"Manrope",ui-sans-serif,system-ui,sans-serif;background:
      radial-gradient(120% 80% at 0% 0%,rgba(255,140,60,0.14) 0%,rgba(255,140,60,0) 45%),
      linear-gradient(180deg,#fffaf3 0%,#f5efe4 55%,#efe8dc 100%);
      color:#1a1a1f;display:flex;justify-content:center;align-items:center;min-height:100vh;padding:1.25rem}
    .card{background:#fff;border:1px solid rgba(15,15,15,0.08);border-radius:22px;padding:1.75rem 1.75rem 1.5rem;max-width:520px;width:100%;
      box-shadow:inset 0 1px 0 rgba(255,255,255,0.9),0 30px 80px -36px rgba(20,20,20,0.28)}
    .brand{display:flex;flex-direction:column;align-items:flex-start;gap:0.35rem;margin-bottom:1.25rem;padding-bottom:1.1rem;border-bottom:1px solid rgba(15,15,15,0.06)}
    .brand-logo{display:block;height:36px;width:auto;object-fit:contain}
    .brand-tag{font-size:0.78rem;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:#ff6c02}
    .user{display:flex;align-items:center;gap:0.75rem;padding:0.85rem 0.9rem;margin-bottom:1.25rem;border-radius:14px;background:#f7f4ee;border:1px solid rgba(15,15,15,0.06)}
    .avatar{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#ff6c02,#ff8a3d);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-family:"Sora",sans-serif;font-size:0.85rem;flex-shrink:0}
    .user-info{flex:1;min-width:0}
    .user-name{color:#14141a;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .user-email{color:#6b6b76;font-size:0.85rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .logout{background:#fff;border:1px solid rgba(15,15,15,0.12);color:#6b6b76;padding:0.4rem 0.75rem;border-radius:999px;font-size:0.8rem;font-weight:600;cursor:pointer}
    .logout:hover{border-color:rgba(15,15,15,0.22);color:#14141a}
    h1{font-family:"Sora",ui-sans-serif,system-ui,sans-serif;font-size:1.35rem;font-weight:600;letter-spacing:-0.02em;color:#14141a;margin-bottom:0.4rem}
    .subtitle{color:#6b6b76;margin-bottom:1.35rem;font-size:0.95rem;line-height:1.45}
    .client{color:#ff6c02;font-weight:700}
    .section{margin-bottom:1.25rem}
    .section-title{color:#8a8a96;font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:0.55rem}
    .permissions{background:#f7f4ee;border-radius:12px;padding:0.85rem 1rem;border:1px solid rgba(15,15,15,0.05)}
    .permissions li{margin:0.35rem 0;color:#3d3d48;font-size:0.9rem;list-style:none}
    .token-row{display:flex;align-items:center;gap:0.5rem;padding:0.7rem 0.8rem;background:#faf8f4;border:1px solid rgba(15,15,15,0.08);border-radius:12px;margin-bottom:0.45rem;cursor:pointer}
    .token-row.active{border-color:#ff6c02;background:#fff7ee;box-shadow:0 0 0 1px rgba(255,108,2,0.2)}
    .token-name{flex:1;color:#14141a;font-size:0.9rem;font-weight:600}
    .token-expiry{color:#8a8a96;font-size:0.8rem}
    .badge{background:#efe8dc;color:#6b6b76;padding:0.15rem 0.45rem;border-radius:6px;font-size:0.7rem;font-weight:700;text-transform:uppercase}
    .badge-warn{background:#fde8e8;color:#b42318}
    .badge-bm{background:#fff3e8;color:#a63d00;text-transform:none;max-width:14ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .no-tokens{color:#6b6b76;background:#f7f4ee;border-radius:12px;padding:1rem;text-align:center;font-size:0.9rem;border:1px dashed rgba(15,15,15,0.12)}
    details{background:#f7f4ee;border-radius:12px;padding:0.85rem 1rem;margin-bottom:1rem;border:1px solid rgba(15,15,15,0.05)}
    details summary{cursor:pointer;color:#a63d00;font-size:0.9rem;font-weight:600}
    details[open] summary{margin-bottom:0.75rem}
    details input[type="text"],details input[type="password"]{width:100%;padding:0.6rem 0.8rem;background:#fff;border:1px solid rgba(15,15,15,0.12);border-radius:10px;color:#14141a;margin-bottom:0.5rem;font:inherit}
    details input:focus{outline:none;border-color:#ff6c02;box-shadow:0 0 0 3px rgba(255,108,2,0.18)}
    details button{padding:0.55rem 1rem;background:#14141a;color:#fff;border:none;border-radius:10px;cursor:pointer;font-size:0.85rem;font-weight:600}
    details button:hover{background:#2a2a32}
    button.approve,button.deny{width:100%;padding:0.85rem;border:none;border-radius:14px;font-size:1rem;font-weight:700;cursor:pointer;margin-top:0.5rem;font-family:"Sora",sans-serif}
    .approve{background:linear-gradient(135deg,#ff6c02,#ff8a3d);color:#fff;box-shadow:0 14px 28px -12px rgba(255,108,2,0.65)}
    .approve:hover{filter:brightness(1.03)}
    .approve:disabled{background:#d9d4cb;color:#8a8a96;cursor:not-allowed;box-shadow:none}
    .deny{background:#fff;color:#6b6b76;border:1px solid rgba(15,15,15,0.12)!important}
    .deny:hover{background:#f7f4ee;color:#14141a}
    .inline{display:inline}
    .hint{color:#8a8a96;font-size:0.8rem;margin-top:0.5rem;line-height:1.4}
    .hint a{color:#ff6c02;font-weight:600}
    .manage-link{display:inline-block;margin-bottom:1rem;color:#ff6c02;font-size:0.85rem;font-weight:600;text-decoration:none}
    .manage-link:hover{text-decoration:underline}
    .row-actions{display:flex;gap:0.4rem;align-items:center}
    .row-actions button{padding:0.35rem 0.65rem;background:#fff;color:#6b6b76;border:1px solid rgba(15,15,15,0.12);border-radius:8px;font-size:0.75rem;font-weight:600;cursor:pointer}
    .row-actions button:hover{border-color:rgba(15,15,15,0.22);color:#14141a}
    .danger{background:#fde8e8!important;color:#b42318!important;border:1px solid #f5c2c0!important}
    .danger:hover{background:#fbd5d5!important}
    .footer{margin-top:1.25rem;padding-top:1rem;border-top:1px solid rgba(15,15,15,0.06);text-align:center;font-size:0.78rem;color:#8a8a96}
    .footer a{color:#6b6b76;font-weight:600;text-decoration:none}
    .footer a:hover{color:#ff6c02}`;

export const PAGE_EXTRA_STYLES = `    .active-mark{color:#ff6c02;font-size:0.75rem;font-weight:700}`;

export const CONNECTIONS_PATH = "/auth/connections";

function formatUpdatedAt(updatedAt: number | null): string {
  if (!updatedAt) return "";
  return new Date(updatedAt * 1000).toISOString().slice(0, 10);
}

export interface ApifySectionContext {
  status: ApifyTokenStatus;
  /** Internal path the POST handlers redirect back to. Already validated by the caller. */
  returnTo: string;
  variant: "consent" | "connections";
}

/**
 * The consent variant deliberately omits the disconnect button: dropping a
 * credential mid-OAuth is a destructive action the user did not come here for.
 */
export function renderApifySection(ctx: ApifySectionContext): string {
  const returnHidden = `<input type="hidden" name="return" value="${escapeHtml(ctx.returnTo)}" />`;
  const tokenField = `<input type="password" name="apify_token" placeholder="apify_api_…" required minlength="10" maxlength="200" autocomplete="off" />`;

  const registerForm = `<form method="POST" action="/auth/register-apify-token">
        ${returnHidden}
        ${tokenField}
        <button type="submit">Valider et enregistrer</button>
      </form>
      <p class="hint">Obtenez-le sur <a href="https://console.apify.com/settings/integrations" target="_blank" rel="noopener noreferrer">console.apify.com</a>. Environ 0,75 USD pour 1 000 annonces.</p>`;

  if (!ctx.status.registered) {
    return `<div class="section">
      <div class="section-title">Apify — Ad Library (opcional)</div>
      <details>
        <summary>Connecter Apify pour analyser les annonces concurrentes</summary>
        ${registerForm}
      </details>
      ${ctx.variant === "consent" ? `<p class="hint">Optionnel : pas nécessaire pour approuver.</p>` : ""}
    </div>`;
  }

  const account = escapeHtml(ctx.status.apifyUsername ?? ctx.status.apifyUserId ?? "compte Apify");
  const updated = formatUpdatedAt(ctx.status.updatedAt);
  const disconnect =
    ctx.variant === "connections"
      ? `<form method="POST" action="/auth/delete-apify-token" class="inline">
          ${returnHidden}
          <button type="submit" class="danger">Déconnecter</button>
        </form>`
      : "";

  return `<div class="section">
      <div class="section-title">Apify — Ad Library (opcional)</div>
      <div class="token-row">
        <span class="token-name">${account}</span>
        <span class="badge">connecté</span>
        ${updated ? `<span class="token-expiry">${updated}</span>` : ""}
        <span class="row-actions">${disconnect}</span>
      </div>
      <details>
        <summary>Remplacer le token</summary>
        ${registerForm}
      </details>
    </div>`;
}

export interface ConnectionsPageContext {
  user: { fbUserId: string; email: string | null; name: string | null };
  tokens: MetaTokenSummary[];
  activeName: string | null;
  apify: ApifyTokenStatus;
}

export function userInitials(user: { name: string | null; email: string | null }): string {
  return (user.name ?? user.email ?? "?")
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** `kind` and the day count are trusted enum/number values, so only names are escaped. */
export function describeTokenExpiry(token: MetaTokenSummary): string {
  if (token.kind === "system_user") return "n'expire pas";
  if (!token.expiresAt) return "—";
  return `${Math.max(0, Math.ceil((token.expiresAt - Date.now() / 1000) / 86400))} jours`;
}

function renderMetaTokenRows(ctx: ConnectionsPageContext): string {
  if (ctx.tokens.length === 0) {
    return `<p class="no-tokens">Aucun token Meta connecté. Déconnectez-vous puis reconnectez-vous, ou enregistrez un token System User depuis l'écran d'autorisation.</p>`;
  }

  return ctx.tokens
    .map((t) => {
      const isActive = t.name === ctx.activeName;
      const expired = t.isExpired ? '<span class="badge badge-warn">expiré</span>' : "";
      const businessChip = t.businessName
        ? `<span class="badge badge-bm" title="Business Manager">${escapeHtml(t.businessName)}</span>`
        : "";
      const action = isActive
        ? '<span class="active-mark">actif</span>'
        : `<form method="POST" action="/auth/select-token" class="inline">
            <input type="hidden" name="name" value="${escapeHtml(t.name)}" />
            <input type="hidden" name="return" value="${CONNECTIONS_PATH}" />
            <button type="submit">Utiliser</button>
          </form>`;

      return `<div class="token-row${isActive ? " active" : ""}">
        <span class="token-name">${escapeHtml(t.name)}</span>
        <span class="badge">${t.kind === "system_user" ? "system" : "personal"}</span>
        ${businessChip}
        ${expired}
        <span class="token-expiry">${describeTokenExpiry(t)}</span>
        <span class="row-actions">${action}</span>
      </div>`;
    })
    .join("\n");
}

export function renderConnectionsPage(ctx: ConnectionsPageContext): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
${pageHead("Connexions — Orkestria", PAGE_EXTRA_STYLES)}
</head>
<body>
  <div class="card">
    ${brandHeader()}
    <div class="user">
      <div class="avatar">${escapeHtml(userInitials(ctx.user) || "U")}</div>
      <div class="user-info">
        <div class="user-name">${escapeHtml(ctx.user.name ?? "Utilisateur Meta")}</div>
        <div class="user-email">${escapeHtml(ctx.user.email ?? ctx.user.fbUserId)}</div>
      </div>
      <form method="POST" action="/auth/logout" class="inline">
        <button type="submit" class="logout">Se déconnecter</button>
      </form>
    </div>

    <h1>Connexions Meta</h1>
    <p class="subtitle">Identifiants enregistrés pour votre compte Orkestria. Ils s'appliquent à toutes les autorisations MCP.</p>

    <div class="section">
      <div class="section-title">Tokens Meta</div>
      ${renderMetaTokenRows(ctx)}
    </div>

    ${renderApifySection({ status: ctx.apify, returnTo: CONNECTIONS_PATH, variant: "connections" })}
    ${brandFooter()}
  </div>
</body>
</html>`;
}
