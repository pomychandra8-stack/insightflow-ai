import { test, expect } from "@playwright/test";

test("redirects unauthenticated user to login and logs in", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login/);

  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.getByText("Overview")).toBeVisible();
});