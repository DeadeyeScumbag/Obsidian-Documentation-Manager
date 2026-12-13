(function () {
  function renderSourceLink() {
    for (const table of document.querySelectorAll("table.frontmatter")) {
      for (const row of table.querySelectorAll("tr")) {
        const key = row.querySelector("th");
        const value = row.querySelector("td");
        if (key?.textContent !== "fileName" || !value || value.children.length) {
          continue;
        }

        const match = /^\[([^\]\r\n]+)\]\((vscode:\/\/file\/[^)\r\n]+)\)$/.exec(
          value.textContent ?? "",
        );
        if (!match) continue;

        const link = document.createElement("a");
        link.textContent = match[1];
        link.setAttribute("href", match[2]);
        value.replaceChildren(link);
        table.classList.add("odm-frontmatter");
      }
    }
  }

  if (document.readyState === "complete") {
    renderSourceLink();
  } else {
    window.addEventListener("load", renderSourceLink, { once: true });
  }
  window.addEventListener("vscode.markdown.updateContent", renderSourceLink);
})();
