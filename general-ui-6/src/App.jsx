import './App.css'
import Header from './components/header/header'
import Footer from './components/header/footer/footer'
import Home from './pages/home/home'

function App() {
  return (
    <>
      <Header />
      <main>
        <Home />
      </main>
      <Footer />
    </>
  )
}

export default App
