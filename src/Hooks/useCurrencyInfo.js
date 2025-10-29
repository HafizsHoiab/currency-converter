import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          `https://github.com/fawazahmed0/exchange-api/blob/main/other/Common-Currency.json
`
        );
        const json = await res.json();
        console.log("Fetched data for:", currency, json);
        setData(json[currency]); // ✅ store nested currency data
      } catch (err) {
        console.error("Error fetching currency data:", err);
      }
    };
    fetchData();
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
