const input = document.getElementById("siteInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

async function loadSites() {
  const data = await browser.storage.local.get("blockedSites");
  const sites = data.blockedSites || [];

  list.innerHTML = "";

  sites.forEach(site => {
    const li = document.createElement("li");
    li.textContent = site;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
		removeBtn.classList.add("btn-remove")

    removeBtn.onclick = async () => {
      const newSites = sites.filter(s => s !== site);
      await browser.storage.local.set({ blockedSites: newSites });
      loadSites();
    };

    li.appendChild(removeBtn);
    list.appendChild(li);
  });
}

addBtn.onclick = async () => {
  const value = input.value.trim();
  if (!value) return;

  const data = await browser.storage.local.get("blockedSites");
  const sites = data.blockedSites || [];

  if (!sites.includes(value)) {
    sites.push(value);
    await browser.storage.local.set({ blockedSites: sites });
  }

  input.value = "";
  loadSites();
};

loadSites();
