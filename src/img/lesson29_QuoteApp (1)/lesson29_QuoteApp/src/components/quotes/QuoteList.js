import { Fragment } from 'react';
import QuoteItem from './QuoteItem';
import classes from './QuoteList.module.css';
import { useLocation, useNavigate } from 'react-router-dom';
// import { sort } from 'lodash'

const sortQuotes = (quotes, isAscending) => {
  return quotes.sort((quoteA, quoteB) => {
    if(isAscending) {
      return quoteA.id > quoteB.id ? 1: -1
    }else {
      return quoteA.id < quoteB.id ? 1: -1
    }
  })
}
const QuoteList = (props) => {
  const location = useLocation()
  const navigate = useNavigate()
   console.log(location);

  const sortingChangeHandler = () => {
    navigate({
      pathname: '/quotes/',
      search:` ?sort=${isSortingAscending ? 'desc' : 'asc'}`
    })
  }
  const searchParams = new URLSearchParams(location.search)
  const isSortingAscending = searchParams.get('sort') === 'asc';

  const sortedQuotes = sortQuotes(props.quotes, isSortingAscending)

  return (
    <Fragment>
      <div>
        <button onClick={sortingChangeHandler}  className='btn--flat'>Sort {isSortingAscending ? 'descending' : 'ascending'}</button>
      </div>
      <ul className={classes.list}>
        {sortedQuotes.map((quote) => (
          <QuoteItem
            key={quote.id}
            id={quote.id}
            author={quote.author}
            text={quote.text}
          />
        ))}
      </ul>
    </Fragment>
  );
};

export default QuoteList



// import { Fragment } from 'react';
// import QuoteItem from './QuoteItem';
// import classes from './QuoteList.module.css';
// import { useLocation,useNavigate } from 'react-router-dom';


// const sortQuotes = (quotes, isAscending)=> {
//   return quotes.sort((quoteA, quoteB) => {
//     if (isAscending){
//       return quoteA.id > quoteB.id ? 1: -1
//     } else {
//       return quoteA.id < quoteB.id ? 1: -1
//     }
//   })
// }

// const QuoteList = (props) => {
//   const location = useLocation()
//   const navigate = useNavigate()
//   console.log(location);

//   const sortingChangeHandler =() => {
//     navigate ({
//       pathname: '/quotes/',
//       search: `sort=${isSortingAscending ? 'des' : 'asc'}`
//     })
//   }

//   const searchParams = new URLSearchParams (location.search)
//   const isSortingAscending =searchParams.get ('sort') === 'asc'

//   const sortQuotes = sortQuotes(props.quotes, isSortingAscending)
  


//   return (
//     <Fragment>
//       <div>
//         <button onClick={sortingChangeHandler} className='btn-flat'>Sort {isSortingAscending ? 'descending' : 'ascending'} </button>
//       </div>
//       <ul className={classes.list}>
//         {sortQuotes.map((quote) => (
//           <QuoteItem
//             key={quote.id}
//             id={quote.id}
//             author={quote.author}
//             text={quote.text}
//           />
//         ))}
//       </ul>
//     </Fragment>


//   );
// };

// export default QuoteList;


