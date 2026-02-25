import { ManhuaguiSearchAPI } from "./manhuagui_search";

const manga = new ManhuaguiSearchAPI();

manga.search("咒數回站");
manga.checkDataResult();

console.log(manga.searchResults);
