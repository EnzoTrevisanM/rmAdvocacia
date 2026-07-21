import './styles/global.css';
import Topbar from './components/Topbar';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <header id="header">
        <Topbar />
        <Navbar />
      </header>

      <main>
        <Home />
        <About />
        <Services />
        <Gallery />
      </main>

      <Footer />
    </>
  );
}
