import { When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";
import checkboxesPage from "../pageobjects/checkboxes.page.js";

When(/^I select checkbox (\d)$/, async function (num) {
  this.num = num;
  await checkboxesPage.select(num);
});

Then(/^The checkbox should be checked$/, async function () {
  const checkbox = await checkboxesPage.elements.checkbox(this.num);
  await expect(checkbox).toHaveAttribute("checked");
});
