import { R7SearchAPI, R7SearchError } from "./model";
import { load } from "cheerio";

export interface ManhuaguiSearchResult {
  title: string;
  thumb: string;
  url: string;
}

export class ManhuaguiSearchAPI extends R7SearchAPI {
  url: string = "";
  public searchResults: ManhuaguiSearchResult[] = [];
  private html: string = "";

  async search(keyword: string): Promise<void> {
    this.url = `https://tw.manhuagui.com/s/${keyword}.html`;
    const response = await fetch(this.url);

    if (!response.ok) {
      throw new R7SearchError(
        `Failed to fetch data from Manhuagui: ${response.status}`,
        response.statusText,
      );
    }
    this.html = await response.text();
    const $ = load(this.html);

    $(".book-result")
      .find("li.cf")
      .each((_, element) => {
        const title = $(element).find(".book-detail").find("a").text();
        const url =
          "https://tw.manhuagui.com/" +
          $(element).find(".book-detail").find("a").attr("href");
        const thumb =
          "https:" + $(element).find(".book-cover").find("img").attr("src");

        this.searchResults.push({ title, thumb, url });
      });
  }

  checkDataResult(): void {
    if (!this.searchResults.length) {
      throw new R7SearchError("No search results found", this.html);
    }

    if (
      this.searchResults.some(
        (r) => r.thumb === undefined || r.thumb === null || r.thumb === "",
      )
    ) {
      throw new R7SearchError(
        "Some search results are missing thumbnails",
        this.html,
      );
    }
  }
}
