import { expect, test } from "@playwright/test";

for (const [character, lastClassFeature] of Object.entries({ Bender: "Rakish Audacity", Meg: "Dark One's Blessing", Milo: "Steel Defender" })) {
  test(`${character} has Echo of the Nexus and its use resets only on a Long Rest`, async ({ page }) => {
    await page.goto(`/characters/${character}/`);
    await page.waitForLoadState("networkidle");

    const row = page.locator(".features").getByRole("row").filter({ hasText: "[DM] Echo of the Nexus" });
    await expect(row).toHaveCount(1);
    await expect(row.locator("xpath=preceding-sibling::tr[1]")).toContainText(lastClassFeature);
    await expect(row.getByRole("link", { name: "1d4", exact: true })).toHaveCount(0);
    await expect(row.locator("td.modifier")).toHaveText("1d4 / long rest");
    await row.getByRole("button", { name: "Echo of the Nexus", exact: true }).click();
    const dialog = page.locator("dialog.info-tooltip-dialog[open]");
    await expect(dialog).toContainText("Passive – Magical Sensitivity");
    await expect(dialog).toContainText("Active – Ancient Resonance");
    await expect(dialog).toContainText("add 1d4");
    await expect(dialog).toContainText("Arcana, Nature, or Religion");
    await expect(dialog).toContainText("after the roll but before the outcome is determined");
    await expect(dialog).toContainText("does not require Attunement");
    await dialog.getByRole("button", { name: "Close" }).click();

    const checkbox = row.getByRole("checkbox");
    await expect(checkbox).not.toBeChecked();
    await checkbox.check();
    await expect.poll(() => new URL(page.url()).searchParams.get("echo-of-the-nexus-used")).toBe("1");
    await page.reload();
    await expect(checkbox).toBeChecked();

    await page.getByRole("button", { name: "Short Rest", exact: true }).click();
    await expect(checkbox).toBeChecked();
    await page.getByRole("button", { name: "Long Rest", exact: true }).click();
    await expect(checkbox).not.toBeChecked();
    await expect.poll(() => new URL(page.url()).searchParams.get("echo-of-the-nexus-used")).toBeNull();
  });
}
