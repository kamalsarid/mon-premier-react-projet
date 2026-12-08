import './App.css';

import { Routes, Route } from "react-router-dom"
import Home from './Home';
import NavBar from './NavBar';
import About from './About'
import Articles from './Articles'
import NotFound from './NotFound';
import ArticleDetail from './ArticleDetail';

function App() {
  return (
    <div className="App">
      <NavBar />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/articles' element={<Articles />}></Route>
        <Route path='/articles/:id' element={<ArticleDetail />}></Route>
        <Route path='*' element={<NotFound />}></Route>
      </Routes>
    </div>
  );
}

export default App;
