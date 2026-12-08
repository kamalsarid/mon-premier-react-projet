import { useNavigate } from "react-router-dom";
function About() {
const navigate = useNavigate();
const GotoHome = () => {
navigate("/")
}
return(
    <div>
    <button onClick={GotoHome}>Aller à Accueil</button>
    </div>
)
}
export default About;