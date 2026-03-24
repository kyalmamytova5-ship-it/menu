import React from 'react';
import QuoteForm from '../quotes/QuoteForm';
import { useNavigate } from 'react-router-dom';

const NewQuote = () => {

    const navigate = useNavigate()

    const addQuoteHandler = (quote) => {
        console.log(quote);

        navigate('/quotes')
        
    }
    return (
        <QuoteForm onAddQuote={addQuoteHandler}/>
    );
};

export default NewQuote;




// import React from 'react'
// import QuoteForm from '../quotes/QuoteForm'
// import {useNavigate} from 'react-router-dom'



// const NewQuote = () => {

//   const navigate = useNavigate()

//   const addQuoteHandler=(quote) => {
//     console.log(quote);

//     navigate('/quotes')
    
//   }
//   return (
//     <QuoteForm onAddQuote={addQuoteHandler} />
//   )
// }

// export default NewQuote


