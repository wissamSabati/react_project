import './App.css';
import About from './components/about/About';
import Contact from './components/contact/Contact';
import ExoProps from './components/ExoProps';
import ExoState from './components/ExoState';
import Home from './components/Home';
import Service from './components/Service';
import UseStateHook from './components/UseStateHook';

function App() {
  return (
    <div className="App">
     <Home />
     <Contact/>
     <Service/> 
     <About nom ={'amina'} age ={"22"}/>
     <About nom ={'wissam'} age ={"23"}/>
     <ExoProps module1={12} module2={10} />
     <UseStateHook/>
     <ExoState/>
    </div>
  );
}

export default App;
