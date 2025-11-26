function CountryCard({ country }) {
return (
<div className="card">
<img src={country.flags.png} alt="flag" />
<h3>{country.name.common}</h3>
<p><strong>Population:</strong> {country.population.toLocaleString()}</p>
<p><strong>Region:</strong> {country.region}</p>
<p><strong>Capital:</strong> {country.capital ? country.capital[0] : "None"}</p>
</div>
);
}

export default CountryCard;