import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/home';
import About from './pages/about';
import Gallery from './pages/gallery';
import Profile from './pages/profile';

function App() {
  return (
    <main>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/gallery' element={<Gallery />} />
          <Route path='/profile' element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </main>
  );
}

export default App;
