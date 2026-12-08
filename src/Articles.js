import { Link } from 'react-router-dom'
function Articles() {
return(
    <div>
        <h2>Liste des articles : l'article 2 </h2>
        <Link to="/articles/1">Article 1</Link><br></br>
        <Link to="/articles/2">Article 2</Link>    
    </div>
)
}
export default Articles;