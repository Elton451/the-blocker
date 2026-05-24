browser.webNavigation.onCommitted.addListener(async (details) => {
	if (details.frameId !== 0) return;
	if (details.url.startsWith("moz-extension://")) return;

	const data = await browser.storage.local.get("blockedSites");
	const blockedSites = data.blockedSites || [];

	const url = new URL(details.url);

	const shouldBlock = blockedSites.some((site) => site.includes(url.hostname));

	if (shouldBlock) {
		await browser.tabs.update(details.tabId, {
			url: browser.runtime.getURL("block.html"),
		});
	}
});
