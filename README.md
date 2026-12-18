# argocd

**Argo CD cheat sheet**, served at **https://argocd.matheenaiops.com**.

A searchable reference of `argocd` CLI and kubectl commands for Argo CD, grouped into categories (Install & access, Login & context, Create applications, Manage applications, Sync & rollback, ApplicationSets, Clusters, Repositories, Projects, Accounts & RBAC, kubectl for Argo CD, Admin & backup).

- **Hover** a command (or tap it on a phone) to see what it does.
- **Copy** copies the command. Replace `<placeholders>` with your own values.
- **Search** with the box at the top (press `/`). `?q=logs` in the URL pre-fills it.
- The **side menu** jumps to a category and highlights the one you're reading.
- Light and dark mode follow your system, or use the moon button.
- The top-left logo and the browser-tab icon are the tool's official logo (`logo.svg`).

Covers the `argocd` CLI; the kubectl section works on any cluster where Argo CD is installed.

## Editing

All commands live in `commands.js`. Each category is:

```js
{ id: "category-id", name: "Category name", intro: "optional one-line note", cmds: [
  { c: "argocd app sync <app>", t: "Sync now", d: "What it does, shown on hover. `code` in backticks is formatted." }
] }
```

Plain HTML, CSS and JavaScript with no build step. Preview locally with `python3 -m http.server` and open http://localhost:8000.

## Hosting (GitHub Pages + subdomain)

1. **Settings → Pages**: *Deploy from a branch*, branch `main`, folder `/ (root)`.
2. The `CNAME` file already contains `argocd.matheenaiops.com`.
3. At your DNS provider, add a **CNAME** record: name `argocd`, value `matheen-arena.github.io`.
4. Back in **Settings → Pages**, tick **Enforce HTTPS** once the certificate is issued (can take up to an hour).
