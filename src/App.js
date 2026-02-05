import './App.css';
import About from './components/about/About';
import Contact from './components/contact/Contact';
import Home from './components/Home';
import Service from './components/Service';

function App() {
  return (
    <div className="App">
     <Home />
     <Contact/>
     <Service/> 
     <About nom = {'amina'} age = {"22"}/>
     <About nom = {'wissam'} age = {"23"}/>
    </div>
  );
}

export default App;
