import { test } from "../fixtures/fixtures";
import { defaultCourseTitle, searchData } from "../pages/test-data/test-data";

test.describe("course catalog search", () => {
  for (const search of searchData) {
    test(search.title, async ({ searchPage, loginAsStudent }) => {
      await test.step("open catalog of courses", async () => {
        await searchPage.openCoursesCatalogCheck();
      });
      await test.step("search performing", async () => {
        await searchPage.searchPerform(search.query, search.category);
      });
      await test.step("search result check", async () => {
        await searchPage.searchResultCheck(search.found, defaultCourseTitle);
      });
    });
  }
  test("newly created by api course is found by title", async ({
    courseApiCreate,
    loginAsStudent,
    searchPage,
  }) => {
    await test.step("open catalog of courses", async () => {
      await searchPage.openCoursesCatalogCheck();
    });
    await test.step("perform search by name of created course", async () => {
      await searchPage.searchPerform(courseApiCreate.title, "");
    });
    await test.step("search result check", async () => {
      await searchPage.searchResultCheck(true, courseApiCreate.title);
    });
  });
  test("newly created by api course is found by title and category", async ({
    courseApiCreate,
    loginAsStudent,
    searchPage,
  }) => {
    await test.step("open catalog of courses", async () => {
      await searchPage.openCoursesCatalogCheck();
    });
    await test.step("perform search by name of created course", async () => {
      await searchPage.searchPerform(
        courseApiCreate.title,
        courseApiCreate.category,
      );
    });
    await test.step("search result check", async () => {
      await searchPage.searchResultCheck(true, courseApiCreate.title);
    });
  });
});
