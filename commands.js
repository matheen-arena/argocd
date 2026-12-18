/* Argo CD cheat sheet — the commands.
   Each category has commands: { c: command, t: short title, d: what it does (shown on hover) }.
   Words in <angle brackets> are placeholders to replace. Edit this file to add or change commands. */
window.CHEATSHEET = [
  {
    id: "install", name: "Install & access", icon: "download",
    intro: "Argo CD runs in its own namespace (argocd by default). These commands install it and get you to the UI or API.",
    cmds: [
      { c: "kubectl create namespace argocd", t: "Create the namespace", d: "Argo CD's components and its Application objects live here." },
      { c: "kubectl apply -n argocd --server-side --force-conflicts -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml", t: "Install Argo CD", d: "Installs the latest stable release. Server-side apply avoids errors from the large CRDs. Use a vX.Y.Z tag in the URL to pin a version." },
      { c: "kubectl get pods -n argocd", t: "Check the components", d: "The server, repo-server, application-controller, redis, dex and applicationset-controller should all be Running." },
      { c: "kubectl port-forward svc/argocd-server -n argocd 8080:443", t: "Open the UI locally", d: "Makes the Argo CD UI and API available at https://localhost:8080 without exposing them publicly." },
      { c: "argocd admin initial-password -n argocd", t: "Get the admin password", d: "Prints the auto-generated password for the admin user. Change it after first login, then delete the argocd-initial-admin-secret." },
      { c: "kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath='{.data.password}' | base64 -d", t: "Admin password with kubectl", d: "The same password, read straight from the secret." },
      { c: "argocd version", t: "CLI and server versions", d: "Shows the argocd CLI version and, when logged in, the server version. Add --client for the CLI only." }
    ]
  },
  {
    id: "login", name: "Login & context", icon: "key",
    cmds: [
      { c: "argocd login <server> --username admin", t: "Log in", d: "Logs the CLI in to an Argo CD server, for example argocd.example.com or localhost:8080. Prompts for the password." },
      { c: "argocd login localhost:8080 --insecure", t: "Log in through port-forward", d: "Skips TLS certificate checks. Only for local port-forwarding or test setups." },
      { c: "argocd login <server> --grpc-web", t: "Log in behind a proxy or ingress", d: "Uses gRPC-Web over HTTP/1.1. Needed when an ingress or load balancer doesn't pass plain gRPC." },
      { c: "argocd login <server> --sso", t: "Log in with SSO", d: "Opens your browser to sign in through the configured OIDC or Dex provider." },
      { c: "argocd context", t: "List servers", d: "Shows the Argo CD servers the CLI has logged in to. The current one is marked." },
      { c: "argocd context <server>", t: "Switch server", d: "Makes another logged-in server the default for later commands." },
      { c: "argocd account update-password", t: "Change your password", d: "Changes the password of the account you're logged in as. Prompts for the current and new password." },
      { c: "argocd account get-user-info", t: "Who am I?", d: "Shows the logged-in user, their groups and whether the session is valid." },
      { c: "argocd logout <server>", t: "Log out", d: "Removes the saved session for the server." }
    ]
  },
  {
    id: "apps-create", name: "Create applications", icon: "plus",
    cmds: [
      { c: "argocd app create <app> --repo <repo-url> --path <path> --dest-server https://kubernetes.default.svc --dest-namespace <ns>", t: "Create an app from Git", d: "Tracks the manifests in <path> of the repo and deploys them to <ns> in the cluster Argo CD runs in." },
      { c: "argocd app create <app> --repo <repo-url> --path <path> --dest-server https://kubernetes.default.svc --dest-namespace <ns> --sync-policy automated --auto-prune --self-heal", t: "Create with auto-sync", d: "Syncs automatically when Git changes, deletes resources removed from Git (prune), and reverts manual changes in the cluster (self-heal)." },
      { c: "argocd app create <app> --repo <repo-url> --path <path> --dest-server https://kubernetes.default.svc --dest-namespace <ns> --sync-option CreateNamespace=true", t: "Create the namespace on sync", d: "Argo CD creates the destination namespace if it doesn't exist." },
      { c: "argocd app create <app> --repo <helm-repo-url> --helm-chart <chart> --revision <version> --dest-server https://kubernetes.default.svc --dest-namespace <ns>", t: "Create from a Helm chart", d: "Deploys a chart version from a Helm repository." },
      { c: "argocd app create <app> --repo <repo-url> --path <chart-path> --values <values-file> --helm-set <key>=<value> --dest-server https://kubernetes.default.svc --dest-namespace <ns>", t: "Helm values and overrides", d: "Uses a values file from the repo and overrides single values." },
      { c: "argocd app create <app> --repo <repo-url> --path <path> --project <project> --dest-name <cluster-name> --dest-namespace <ns>", t: "Deploy to another cluster", d: "Uses a cluster registered with `argocd cluster add`, inside an Argo CD project." },
      { c: "argocd app create --file <application.yaml>", t: "Create from a YAML file", d: "Creates an app from an Application manifest. You can also `kubectl apply -n argocd -f` the same file." }
    ]
  },
  {
    id: "apps", name: "Manage applications", icon: "grid",
    cmds: [
      { c: "argocd app list", t: "List apps", d: "Shows every application with its project, sync status, health, repo and destination." },
      { c: "argocd app list -p <project>", t: "Apps in one project", d: "Filters the list by Argo CD project." },
      { c: "argocd app get <app>", t: "App details", d: "Shows sync and health status, the Git revision, sync policy, and every resource with its status." },
      { c: "argocd app get <app> --refresh", t: "Re-check Git now", d: "Makes Argo CD compare against Git immediately instead of waiting for the next poll (3 minutes by default)." },
      { c: "argocd app get <app> --hard-refresh", t: "Hard refresh", d: "Also clears the manifest cache and regenerates manifests. Use it when Helm or Kustomize output looks stale." },
      { c: "argocd app diff <app>", t: "What's out of sync", d: "Shows the difference between the live cluster and what Git says should be there." },
      { c: "argocd app manifests <app>", t: "Rendered manifests", d: "Prints the final manifests Argo CD would apply, after Helm or Kustomize rendering." },
      { c: "argocd app resources <app>", t: "App resources", d: "Lists every Kubernetes resource the app manages, with sync and health status." },
      { c: "argocd app history <app>", t: "Deployment history", d: "Lists past syncs with their IDs, dates and Git revisions." },
      { c: "argocd app set <app> --revision <branch-or-tag>", t: "Track another branch or tag", d: "Changes the Git revision the app follows." },
      { c: "argocd app set <app> --sync-policy automated", t: "Turn on auto-sync", d: "Argo CD syncs automatically whenever Git changes." },
      { c: "argocd app set <app> --sync-policy none", t: "Turn off auto-sync", d: "Switches to manual syncing. Required before a rollback." },
      { c: "argocd app set <app> --helm-set <key>=<value>", t: "Change a Helm value", d: "Overrides a Helm value in the app's spec." },
      { c: "argocd app logs <app> --kind Deployment --name <name> --follow", t: "Logs of an app's pods", d: "Streams logs from the pods of one of the app's resources, through the Argo CD API." },
      { c: "argocd app actions run <app> restart --kind Deployment --resource-name <name>", t: "Restart a deployment", d: "Runs Argo CD's built-in restart action, which does a rolling restart of the deployment." },
      { c: "argocd app delete <app>", t: "Delete an app and its resources", d: "Deletes the Application and, by default, every Kubernetes resource it created." },
      { c: "argocd app delete <app> --cascade=false", t: "Delete the app, keep resources", d: "Removes only the Application object; the deployed resources keep running." }
    ]
  },
  {
    id: "sync", name: "Sync & rollback", icon: "refresh",
    cmds: [
      { c: "argocd app sync <app>", t: "Sync now", d: "Applies what's in Git to the cluster." },
      { c: "argocd app sync <app> --prune", t: "Sync and delete removed resources", d: "Also deletes resources that are no longer in Git." },
      { c: "argocd app sync <app> --dry-run", t: "Preview a sync", d: "Shows what would change without applying anything." },
      { c: "argocd app sync <app> --resource <group>:<kind>:<name>", t: "Sync one resource", d: "Syncs only that resource, for example :Service:my-svc or apps:Deployment:web (the core group is empty)." },
      { c: "argocd app sync <app> --force", t: "Force sync", d: "Deletes and recreates resources that can't be updated in place. Can cause downtime." },
      { c: "argocd app sync -l <label>=<value>", t: "Sync several apps", d: "Syncs every application whose labels match the selector." },
      { c: "argocd app wait <app> --sync --health --timeout 300", t: "Wait until synced and healthy", d: "Blocks until the app is Synced and Healthy, or fails after 300 seconds. Useful in CI/CD pipelines." },
      { c: "argocd app rollback <app> <history-id>", t: "Roll back", d: "Redeploys a previous sync from `argocd app history`. Auto-sync must be off, or it would sync forward again." },
      { c: "argocd app terminate-op <app>", t: "Stop a running sync", d: "Cancels a sync that is stuck or taking too long." }
    ]
  },
  {
    id: "appsets", name: "ApplicationSets", icon: "layers",
    intro: "ApplicationSets generate many Applications from one template, for example one per cluster or per folder.",
    cmds: [
      { c: "argocd appset list", t: "List ApplicationSets", d: "Shows ApplicationSets and their projects." },
      { c: "argocd appset get <appset>", t: "ApplicationSet details", d: "Shows the generators, template and the applications it created." },
      { c: "argocd appset create <appset.yaml>", t: "Create an ApplicationSet", d: "Creates (or with --upsert updates) an ApplicationSet from a manifest." },
      { c: "argocd appset delete <appset>", t: "Delete an ApplicationSet", d: "Deletes it and, by default, the Applications it generated." },
      { c: "kubectl get applicationsets -n argocd", t: "ApplicationSets with kubectl", d: "The same objects, read with kubectl." }
    ]
  },
  {
    id: "clusters", name: "Clusters", icon: "server",
    cmds: [
      { c: "argocd cluster list", t: "List clusters", d: "Shows the clusters Argo CD can deploy to, their server URLs, versions and connection status." },
      { c: "argocd cluster add <kube-context>", t: "Register a cluster", d: "Uses a context from your kubeconfig. Argo CD creates a service account in that cluster and stores its credentials." },
      { c: "argocd cluster add <kube-context> --name <name>", t: "Register with a friendly name", d: "Gives the cluster a short name you can use with --dest-name." },
      { c: "argocd cluster get <server-url>", t: "Cluster details", d: "Shows the connection state and configuration of a registered cluster." },
      { c: "argocd cluster rm <server-url>", t: "Remove a cluster", d: "Unregisters the cluster. Apps targeting it will stop syncing." }
    ]
  },
  {
    id: "repos", name: "Repositories", icon: "git",
    cmds: [
      { c: "argocd repo list", t: "List repositories", d: "Shows the Git and Helm repositories Argo CD can read, and whether the connection works." },
      { c: "argocd repo add <https-repo-url> --username <user> --password <token>", t: "Add a private Git repo (HTTPS)", d: "Uses a username and personal access token. Public repos need no credentials." },
      { c: "argocd repo add <git@host:org/repo.git> --ssh-private-key-path <key-file>", t: "Add a private Git repo (SSH)", d: "Uses an SSH deploy key." },
      { c: "argocd repo add <helm-repo-url> --type helm --name <name>", t: "Add a Helm repository", d: "Registers a Helm chart repository." },
      { c: "argocd repo add <registry>/<path> --type helm --name <name> --enable-oci", t: "Add an OCI Helm registry", d: "For charts stored in OCI registries such as Amazon ECR or GHCR." },
      { c: "argocd repocreds add <url-prefix> --username <user> --password <token>", t: "Credentials for many repos", d: "A credential template used by every repo whose URL starts with the prefix, such as one GitHub organization." },
      { c: "argocd repo rm <repo-url>", t: "Remove a repository", d: "Removes the repository and its credentials from Argo CD." }
    ]
  },
  {
    id: "projects", name: "Projects", icon: "folder",
    intro: "Projects group applications and limit which repos, clusters, namespaces and resource kinds they may use.",
    cmds: [
      { c: "argocd proj list", t: "List projects", d: "Shows every project. `default` allows everything." },
      { c: "argocd proj create <project> -d https://kubernetes.default.svc,<ns> -s <repo-url>", t: "Create a project", d: "Creates a project allowed to deploy from the repo to the namespace." },
      { c: "argocd proj get <project>", t: "Project details", d: "Shows allowed sources, destinations, resource rules, roles and sync windows." },
      { c: "argocd proj add-destination <project> <server-url> <ns>", t: "Allow another destination", d: "Lets apps in the project deploy to that cluster and namespace." },
      { c: "argocd proj add-source <project> <repo-url>", t: "Allow another repo", d: "Lets apps in the project use this repository." },
      { c: "argocd proj allow-cluster-resource <project> <group> <kind>", t: "Allow cluster-scoped resources", d: "Lets the project create cluster-wide resources, such as Namespace (group empty) or ClusterRole (rbac.authorization.k8s.io)." },
      { c: "argocd proj role create-token <project> <role>", t: "Token for a project role", d: "Creates an API token for automation scoped to the project role." }
    ]
  },
  {
    id: "rbac", name: "Accounts & RBAC", icon: "shield",
    cmds: [
      { c: "argocd account list", t: "List accounts", d: "Shows local accounts and their capabilities (login, apiKey)." },
      { c: "argocd account can-i sync applications '<project>/<app>'", t: "Can I do this?", d: "Answers yes or no for your account. Other actions include get, create, update, delete and override." },
      { c: "argocd account generate-token --account <account>", t: "API token for automation", d: "Creates a token for a local account with the apiKey capability, for CI/CD pipelines." },
      { c: "kubectl edit configmap argocd-rbac-cm -n argocd", t: "Edit RBAC policies", d: "RBAC rules (policy.csv) and the default role live in this ConfigMap." },
      { c: "argocd admin settings rbac validate --policy-file <policy.csv>", t: "Validate an RBAC policy", d: "Checks a policy file for errors before you apply it." }
    ]
  },
  {
    id: "kubectl", name: "kubectl for Argo CD", icon: "terminal",
    intro: "Argo CD stores its state as Kubernetes objects, so kubectl can inspect and fix it directly.",
    cmds: [
      { c: "kubectl get applications -n argocd", t: "List Application objects", d: "The Application custom resources, with sync and health status." },
      { c: "kubectl describe application <app> -n argocd", t: "Application status and conditions", d: "Shows conditions and errors such as ComparisonError or failed syncs." },
      { c: "kubectl get appprojects -n argocd", t: "List AppProjects", d: "The project custom resources." },
      { c: "kubectl logs -n argocd deploy/argocd-repo-server --tail=100", t: "Repo server logs", d: "Errors from cloning Git or rendering Helm and Kustomize show up here." },
      { c: "kubectl logs -n argocd statefulset/argocd-application-controller --tail=100", t: "Application controller logs", d: "Errors from comparing and syncing apps show up here." },
      { c: "kubectl logs -n argocd deploy/argocd-server --tail=100", t: "API server logs", d: "Login, SSO and API errors show up here." },
      { c: "kubectl rollout restart deploy/argocd-repo-server -n argocd", t: "Restart the repo server", d: "Clears a stuck repo server, for example after changing repository credentials." },
      { c: "kubectl edit configmap argocd-cm -n argocd", t: "Edit Argo CD settings", d: "The main settings: URL, SSO, resource customizations, and the Git polling interval (timeout.reconciliation)." },
      { c: "kubectl patch application <app> -n argocd --type merge -p '{\"metadata\":{\"finalizers\":null}}'", t: "Unstick a deleting app", d: "Removes finalizers from an Application stuck in Deleting. Resources it created may be left behind." }
    ]
  },
  {
    id: "admin", name: "Admin & backup", icon: "settings",
    cmds: [
      { c: "argocd admin dashboard -n argocd", t: "Local UI without the server", d: "Starts the Argo CD UI locally using your kubeconfig. Useful with a core (headless) install." },
      { c: "argocd admin export -n argocd > <backup.yaml>", t: "Back up Argo CD", d: "Exports applications, projects, repositories, clusters and settings to one YAML file." },
      { c: "argocd admin import -n argocd - < <backup.yaml>", t: "Restore a backup", d: "Imports data exported with `argocd admin export`." },
      { c: "kubectl apply -n argocd --server-side --force-conflicts -f https://raw.githubusercontent.com/argoproj/argo-cd/<version>/manifests/install.yaml", t: "Upgrade Argo CD", d: "Applies the manifests of a newer version, e.g. v3.0.0. Read the upgrade notes for each minor version first." }
    ]
  }
];
