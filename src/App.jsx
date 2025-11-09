import Input from "./components/Input";
import citiesData from "./cities.json";
import { useState, useEffect } from "react";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [hint, setHint] = useState("");

  // تابعی برای پیدا کردن نزدیک‌ترین شهر به ورودی کاربر
  const findClosestMatch = (input) => {
    if (!input) return "";

    const startsWithMatches = citiesData.filter((city) =>
      city.startsWith(input)
    );

    if (startsWithMatches.length > 0) {
      return startsWithMatches[0];
    }
  };

  useEffect(() => {
    const closestMatch = findClosestMatch(inputValue);
    setHint(closestMatch);
  }, [inputValue]);

  const searchHandler = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="wrapper">
      <h1 className="title"> {hint ? hint : "Find Your City"}</h1>
      <Input handleChange={searchHandler} hint={hint} />
    </div>
  );
}

export default App;
