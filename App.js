
import './index.css';
import Navbar from './Navbar'
import Home from './Home';
import Aboutus from './Aboutus';
import Contactus from './Contactus'

function App() {
  return (
    <div className="App">
      <Navbar/>
      <div className="content">
        <Home/>
        <Aboutus/>
        <Contactus/>
      </div>
    </div>
  );
}

export default App;
