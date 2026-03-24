import React from 'react'
import { Link } from 'react-router-dom'
import b from '../../src/img/burger-king.jpg'
import h from '../img/hot-dog.jpg'
import pizza from '../img/pizza.jpg'
import w from '../img/wrap.jpg'
import sushi from '../img/sushi.jpg'
import pasta from '../img/pasta.jpg'

const Fast_Food = () => {
  return (
    <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)',gap:'20px', backgroundColor:'pink'}}>
      <div>
        <h3>Burger</h3>
        <img style={{width:'50%'}} src={b} alt="" />
        <p>270P</p>
        <Link to='/fast-food'></Link>
      </div>
      <div>
        <h3>Hot_Dog</h3>
        <img style={{width:'50%'}} src={h} alt="" />
        <p>150P</p>
        <Link to='/fast-food'></Link>
      </div>
      <div>
        <h3>Pizza</h3>
        <img style={{width:'50%'}} src={pizza} alt="" />
        <p>470P</p>
        <Link to='/fast-food'></Link>
      </div>
      <div>
        <h3>Wrap</h3>
        <img style={{width:'50%'}} src={w} alt="" />
        <p>370P</p>
        <Link to='/fast-food'></Link>
      </div>
      <div>
        <h3>Sushi</h3>
        <img style={{width:'50%', height:'40%'}} src={sushi} alt="" />
        <p>120P</p>
        <Link to='/fast-food'></Link>
      </div>
      <div>
        <h3>Pasta</h3>
        <img style={{width:'50%', height:'50%'}} src={pasta} alt="" />
        <p>440P</p>
        <Link to='/fast-food'></Link>
      </div>
       
    </div>
  )
}

export default Fast_Food