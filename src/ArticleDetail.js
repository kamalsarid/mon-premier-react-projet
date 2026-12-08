import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function ArticleDetail() {
    const { id } = useParams();
    const navigate = useNavigate(); 
    const [articleTitle, setArticleTitle] = useState("");
    useEffect(()=> {
        setTimeout(()=> {
            if (id === "1") {
                setArticleTitle("Titre du premier article")
            }
            if (id === "2") {
                setArticleTitle("Titre du deuxiéme article")
            }
        }, 500)
    }, [id])
    const handleDeleteAndRedirect = () => {
    console.log("Article supprimé !")
    navigate('/articles')
    }
return(
    <div>
        <h2>Détails de l'article #{id}</h2>
        <h3>{articleTitle}</h3>
        <button onClick={handleDeleteAndRedirect}>Supprimer l'Article</button>

    </div>
)
}
export default ArticleDetail;