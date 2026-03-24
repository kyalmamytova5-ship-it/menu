import React from 'react'
import {  Link,  } from 'react-router-dom'
import wa from '../../img/water.avif'
import juice from '../../img/juice.webp'
import mors from '../../img/mors.jpg'
import smoothie from '../../img/smoothie.jpg'
import pop from '../../img/pop.jpg'
import coca from '../../img/coca-cola.webp'



const Drinks = () => {
  return (
    
    <div style={{display: 'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: '20px', backgroundColor:'pink',}}>
  
        <div>
    <h3>Water</h3> 
        <img style={{width:'50%'}} src={wa} alt="" />
        <p>50p</p>
        <Link to='/drinks'></Link>
        </div>
        <div>
        <h3>Juice</h3>
        <img style={{width:'50%', height:'50%'}} src={juice} alt="" />
        <p>180p</p>
        <Link to='/drinks'></Link>
        </div>
        <div>
        <h3>Mors</h3>
        <img style={{width: '50%', height:'50%'}} src={mors} alt="" />
        <p>100p</p>
        <Link to='/drinks'></Link>
        </div>
        <div>
        <h3>Smoothie</h3>
        <img style={{width:'50%', height:'50%'}} src={smoothie} alt="" />
        <p>250p</p>
        <Link to='/drinks'></Link>
        </div>
        <div>
        <h3>Pop</h3>
        <img style={{width:'50%', height:'50%'}} src={pop} alt="" />
        <p>250p</p>
        <Link to='/drinks'></Link>
        </div>
        <div>
        <h3>Coca-Cola</h3>
        <img style={{width:'50%', height:'50%'}} src={coca} alt="" />
        <p>250p</p>
        <Link to='/drinks'></Link>
        </div>

       
    </div>
    
  )
}

export default Drinks