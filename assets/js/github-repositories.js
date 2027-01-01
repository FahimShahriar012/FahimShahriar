(() => {
  const container = document.getElementById("github-repositories");
  const status = document.getElementById("github-repositories-status");

  if (!container || !status) return;

  const username = "FahimShahriar012";
  const statsUrl = "https://github-stats-extended.vercel.app/api/pin/";

  function makeRepoCard(repository) {
    const card = document.createElement("div");
    card.className = "repo p-2 text-center";

    const link = document.createElement("a");
    link.href = repository.html_url;
    link.rel = "external nofollow noopener";
    link.target = "_blank";
    const failedThemes = new Set();
    const fallback = document.createElement("span");
    fallback.textContent = repository.full_name;
    fallback.hidden = true;
    link.append(fallback);

    for (const theme of ["default", "dark"]) {
      const image = document.createElement("img");
      image.className = `only-${theme === "default" ? "light" : "dark"} w-100`;
      image.alt = `${repository.full_name} GitHub repository card`;
      image.loading = "lazy";
      image.src = `${statsUrl}?${new URLSearchParams({
        username: repository.owner.login,
        repo: repository.name,
        theme,
        locale: "en",
        show_owner: "false",
        description_lines_count: "2",
      })}`;
      image.addEventListener("error", () => {
        failedThemes.add(theme);
        image.remove();
        if (failedThemes.size === 2) fallback.hidden = false;
      });
      link.append(image);
    }

    card.append(link);
    return card;
  }

  async function loadRepositories() {
    const repositories = [];

    for (let page = 1; ; page += 1) {
      const url = new URL(`https://api.github.com/users/${username}/repos`);
      url.search = new URLSearchParams({
        type: "owner",
        sort: "updated",
        direction: "desc",
        per_page: "100",
        page: String(page),
      });

      const response = await fetch(url, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);

      const batch = await response.json();
      if (!Array.isArray(batch)) throw new Error("GitHub returned an unexpected response");

      repositories.push(...batch);
      if (batch.length < 100) break;
    }

    const publicRepositories = repositories.filter(
      (repository) => repository && repository.name && repository.html_url && repository.owner?.login,
    );
    const cards = document.createDocumentFragment();
    for (const repository of publicRepositories) cards.append(makeRepoCard(repository));

    container.replaceChildren(cards);
    status.textContent = `Showing ${publicRepositories.length} public repositories, loaded live from GitHub.`;
  }

  loadRepositories().catch((error) => {
    console.error("Could not refresh public GitHub repositories:", error);
    status.textContent = "Live repository refresh is unavailable right now; showing the saved list instead.";
  });
})();
