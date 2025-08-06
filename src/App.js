import './App.css';
import { useState } from 'react';
import Result from './Result';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom';


const secretNumber = Math.floor(Math.random() * 10) + 1;

function App() {
  const [term, setTerm] = useState('');
  const [submittedTerm, setSubmittedTerm] = useState(null);

  const handleChange = (e) => setTerm(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedTerm(term);
  };

  return (
    <div className="game-container">
      <h1>🎯 Number Guessing Game</h1>
      <p>Guess a number between <strong>1 and 10</strong></p>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Enter your guess..."
          value={term}
          onChange={handleChange}
          min="1"
          max="10"
        />
        <button type="submit">Submit</button>
      </form>

      {submittedTerm && (
        <Result secretNumber={secretNumber} term={submittedTerm} />
      )}
	  <BrowserRouter>
      
    <Routes>
    <Route path='/home' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
	  <Route path='/contact' element={<Contact/>}/>
    </Routes>
    </BrowserRouter>
	 
    </div>
  );
}

export default App;
