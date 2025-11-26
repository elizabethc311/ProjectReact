function Header({ theme, handleTheme }) {
return (
<div className="header">
<h2>REST Countries</h2>
<button onClick={handleTheme}>
{theme === "light" ? "Dark Mode" : "Light Mode"}
</button>
</div>
);
}

export default Header;