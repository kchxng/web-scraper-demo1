import axios from "axios";
import { load } from "cheerio";
import { Exchange } from "./entity/exchange";

const BCEL_EXCHANGE_URL = "https://www.bcel.com.la/bcel/home.html";
const MAX_ROWS = 11;

const parseNumber = (value: string): number => {
  return Number(value.replace(/,/g, "").trim());
};

async function fetchExchangeRates(): Promise<Exchange[]> {
  const { data } = await axios.get(BCEL_EXCHANGE_URL);
  const $ = load(data);

  const exchangeDate = $("#dates_ex").text().trim();

  const exchangeList: Exchange[] = $(".table-striped > tbody > tr")
    .slice(0, MAX_ROWS)
    .map((_, row) => {
      const columns = $(row).find("td");

      return {
        currencyCode: columns.eq(1).text().trim(),
        buy: parseNumber(columns.eq(2).text()),
        sell: parseNumber(columns.eq(3).text()),
      };
    })
    .get();

  console.log("Exchange date:", exchangeDate);
  console.table(exchangeList);

  return exchangeList;
}

fetchExchangeRates().catch((error) => {
  console.error("Failed to fetch exchange rates:", error.message);
});