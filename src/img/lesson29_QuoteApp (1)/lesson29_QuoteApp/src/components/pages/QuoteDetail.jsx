


import React from 'react';
import HighlightedQuote from '../quotes/HighlightedQuote';
import { Link, Outlet, useLocation, useParams } from 'react-router-dom';
import NoQuotesFound from '../quotes/NoQuotesFound';

const DUMMY_QUOTES = [
    { id: 'q1', author: 'Nurbol', text: 'Learning React is awesome' },
    { id: 'q2', author: 'Nurhan', text: 'Learning React is so hard' },
    { id: 'q3', author: 'Daniel', text: 'I will be back, baby' },
]
const QuoteDetail = () => {
    const location  = useLocation()
    // console.log(location.pathname);
    const params = useParams()
    // console.log(params);
    const quote = DUMMY_QUOTES.find((el) => el.id === params.quotesId)
    if(!quote) {
        return <NoQuotesFound/>
    }
    const isCommentsPath = location.pathname.endsWith('comments')
    console.log(isCommentsPath);
    return (
       <>
       <HighlightedQuote text={quote.text} author={quote.author}/>
       {!isCommentsPath && <div className='centered'> 
        <Link to={`/quotes/${params.quotesId}/comments`} className='btn--flat' > Load Comments</Link>

       </div>}
       <Outlet/>
       </>
    );
};
export default QuoteDetail;