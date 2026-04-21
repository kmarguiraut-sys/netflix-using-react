const Section = ({ category, images }) => {
  // the 2 ways you can do it:
  // 1st (props) or 2nd ({categories, images})

  //   since the images are inside of an array we need the method map
  return (
    <div className="section">
      <h2 className="category-title">{category}</h2>
      <div className="images-container">
        {images.map((img) => {
          // Pourquoi .map() pour les images mais pas pour category ?
          // Ta question est très bonne et tu as mis le doigt dessus toi-même : category est une string, images est un tableau.

          // Une string, JSX peut l'afficher directement avec {category}
          // Un tableau, JSX ne sait pas comment l'afficher — il faut lui dire quoi faire de chaque élément, d'où le .map()

          // C'est exactement ça la règle : si c'est une valeur simple (string, number) → affichage direct. Si c'est un tableau → .map().
          return <img src={img} key={img} alt="Movies list" />;
        })}
      </div>
    </div>
  );
};

export default Section;
