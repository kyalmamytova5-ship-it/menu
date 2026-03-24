import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import './App.css';
// import Burger from './pages/fast-food/Burger'
// import Hot_Dog from './pages/fast-food/Hot_Dog';
// import Pizza from './pages/fast-food/Pizza'
// import Wrap from './pages/fast-food/Wrap';
import Fast_Food from './pages/Fast_Food';
import Dessert from './pages/dessert/Dessert';
import Drinks from './pages/drinks/Drinks';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <Routes>
        <Route path='/fast-food' element={<Fast_Food/>}></Route>
        <Route path='/dessert' element={<Dessert/>}></Route>
        <Route path='/drinks' element={<Drinks/>}></Route>

      </Routes>
<div className='main'>
      <ul>
        <button><Link to='fast-food'>Fast_Food</Link></button>
      </ul>

<ul>
  <button><Link to= 'dessert'>Dessert</Link></button>
</ul>
<ul>
  <button><Link to= 'drinks'>Drinks</Link></button>
</ul>
</div>
    </div>
    </BrowserRouter>
  );
}

export default App;
