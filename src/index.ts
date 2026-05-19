import axios from "axios";
import { Exchange } from "./entity/exchange";
import { load } from "cheerio";

const url = "https://www.bcel.com.la/bcel/home.html";
const axiosInstance = axios.create();

axiosInstance
  .get(url)
  .then((response) => {
    const html = response.data;
    const $web = load(html);
    const exchangeList: Exchange[] = [];

    const currencyTableRows = $web(".table-striped > tbody > tr");
    console.log(`Found ${currencyTableRows.length} rows`);

    const exchangDate = $web("#dates_ex").text().trim();
    console.log("============================================");
    console.log(`Exchange date: ${exchangDate}`);
    console.log("============================================");
    // Assuming the exchange rates are in a table with id 'exchangeRates'
    currencyTableRows.slice(0, 11).each((index, element) => {
      const $row = $web(element);
      const tds = $row.find("td");
      const currencyName = tds.eq(1).text().trim();
      const buyPrice = tds.eq(2).text().trim();
      const sellPrice = tds.eq(3).text().trim();
      console.log(
        `Currency: ${currencyName}, Buy: ${buyPrice}, Sell: ${sellPrice}`,
      );

      exchangeList.push({
        currencyCode: currencyName,
        buy: Number(buyPrice.replace(/,/g, "")),
        sell: Number(sellPrice.replace(/,/g, "")),
      });
    });
    console.log("=================Ready to DB================");
    console.log(exchangeList);
    console.log("============================================");
  })
  .catch((error) => {
    console.error("Error fetching exchange rates:", error);
  });
