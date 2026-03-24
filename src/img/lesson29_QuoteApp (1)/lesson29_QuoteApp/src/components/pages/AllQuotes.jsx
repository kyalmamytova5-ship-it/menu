import React from 'react'
import QuoteList from '../quotes/QuoteList'


const DUMMY_QUOTES =[
    { id: 'q1', author: 'Nurbol', text: 'Learning React is awesome' },
    { id: 'q2', author: 'Nurhan', text: 'Learning React is so hard' },
    { id: 'q3', author: 'Nurbol', text: 'I will be back, baby' },
]

const AllQuotes = () => {
  return (
    
        <QuoteList quotes={DUMMY_QUOTES}/>
   
  )
}

export default AllQuotes