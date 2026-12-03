(() => {
  const input = document.getElementById("recipient-name");
  const clean = (value) => String(value || "")
    .replace(/[<>\u0000-\u001f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 32);

  const params = new URLSearchParams(window.location.search);
  const initialName = clean(params.get("name"));
  if (initialName) input.value = initialName;

  const updateTitle = (name) => {
    document.title = name ? `A Rose for ${name}` : "A Rose for You";
  };
  updateTitle(initialName);

  input.addEventListener("input", () => {
    const name = clean(input.value);
    const url = new URL(window.location.href);
    if (name) url.searchParams.set("name", name);
    else url.searchParams.delete("name");
    window.history.replaceState({}, "", url);
    updateTitle(name);
  });
})();