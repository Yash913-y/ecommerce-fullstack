import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import Login from './pages/Login';
import Men from './pages/Men';
import Women from './pages/Women';
import Kids from './pages/Kids';
import Accessories from './pages/Accessories';
import Sale from './pages/Sale';
import ShopNow from './pages/ShopNow';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="App">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/login" element={<Login />} />
              <Route path="/men" element={<Men />} />
              <Route path="/women" element={<Women />} />
              <Route path="/kids" element={<Kids />} />
              <Route path="/accessories" element={<Accessories />} />
              <Route path="/sale" element={<Sale />} />
              <Route path="/shop" element={<ShopNow />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
