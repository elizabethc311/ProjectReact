import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import FilterDropdown from "../components/FilterDropdown";
import CountryCard from "../components/CountryCard";

function Home() {
const [countries, setCountries] = useState([]);
const [search, setSearch] = useState("");
const [region, setRegion] = useState("");

useEffect(() => {
fetch("https://restcountries.com/v3.1/all")
.then((res) => res.json())
.then((data) => setCountries(data))
.catch(() => console.log("API Error"));
}, []);

const filtered = countries.filter((c) => {
const matchSearch = c.name.common
.toLowerCase()
.includes(search.toLowerCase());
const matchRegion = region ? c.region === region : true;
return matchSearch && matchRegion;
});

return (
<div>
<SearchBar setSearch={setSearch} />
<FilterDropdown setRegion={setRegion} />

<div className="grid">
{filtered.map((c) => (
<CountryCard key={c.cca3} country={c} />
))}
</div>
</div>
);
}

export default Home;