import React from 'react'
import { Link } from 'react-router-dom'
import e from '../../img/eclair.jpg'
import m from '../../img/muffins.jpg'
import p from '../../img/pie.jpg'
import t from '../../img/tart.jpg'
import brownie from'../../img/Brownie.jpg'
import creme from '../../img/creme-brulee.jpg'

const Dessert = () => {
  return (
    <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap: '20px', backgroundColor:'pink'}}>
        <div >
          <h3>Eclair</h3>
          <img style={{width:'50%'}} src={e} alt="" />
          <p>150p</p>
          <Link to='/dessert'></Link>
        </div>
        <div>
          <h3>Muffin</h3>
          <img style={{width:'40%', height:'40%'}} src={m} alt="" />
          <p>90p</p>
          <Link to='/dessert'></Link>
        </div>
        <div>
          <h3>Pie</h3>
          <img style={{width:'50%'}} src={p} alt="" />
          <p>340p</p>
          <Link to='/dessert'></Link>
        </div>
        <div>
          <h3>Tart</h3>
          <img style={{width:'50%', height:'40%'}} src={t} alt="" />
          <p>750p</p>
          <Link to='/dessert'></Link>
        </div>
        <div>
          <h3>Brownie</h3>
          <img style={{width:'50%', height:'40%'}} src={brownie} alt="" />
          <p>120p</p>
          <Link to='/dessert'></Link>
        </div>
        <div>
          <h3>Creme-Brulee</h3>
          <img style={{width:'50%', height:'40%'}} src={creme} alt="" />
          <p>750p</p>
          <Link to='/dessert'></Link>
        </div>
    </div>
  )
}

export default Dessert