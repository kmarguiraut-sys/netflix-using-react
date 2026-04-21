import "./App.css";
import Section from "./components/Section";
import movies from "./assets/movies.json";
import logo from "./assets/Netflix-logo.png";

function App() {
  return (
    <div id="background">
      <div className="container">
        <div>
          <img src={logo} className="logo" />
          {/* why can't you just get the logo by doing {logo} inside the divs? */}
        </div>
        <div className="movies">
          {movies.map((elem) => {
            return (
              <Section
                key={elem.category}
                category={elem.category}
                images={elem.images}
                // { "category": "Comédies", "images": ["url1", "url2", ...] }
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
