// import { Routes,Route } from "react-router-dom";
// import AllQuotes from "./components/pages/AllQuotes";
// import NewQuote from "./components/pages/NewQuote";
// import QuoteDetail from "./components/pages/QuoteDetail";
// import Layout from './components/layout/Layout'
// // import Components from './components/comments/Comments'
// import Comments from "./components/comments/Comments";
// import NotFound from "./components/pages/NotFound";

// Routes

// const App = () => {

//   return (
//     <Layout>
//       <Routes>
//         <Route path="/quotes" element={<AllQuotes/>} />
//         <Route path="/quotes/:quotesId" element={<QuoteDetail/>}>
//           <Route path="/quotes/:quotesId/comments" element={<Comments/>} />
//         </Route>

//         <Route path="/new-quote" element={<NewQuote/>}/>
//         <Route path="*" element={<NotFound/>}/>
//       </Routes>
//     </Layout>
//   );
// };

// export default App;

import { Route, Routes } from "react-router-dom";
import AllQuotes from "./components/pages/AllQuotes";
import QuoteDetail from "./components/pages/QuoteDetail";
import NewQuote from "./components/pages/NewQuote";
import Layout from "./components/layout/Layout";
import Comments from "./components/comments/Comments";
import NotFound from "./components/pages/NotFound";

const App = () => {

  return (
    <Layout>
     <Routes>
      <Route path="/quotes" element={<AllQuotes/>}/>
      <Route path="/quotes/:quotesId" element={<QuoteDetail/>}>
        <Route path="/quotes/:quotesId/comments" element={<Comments/>}/>
      </Route>
      <Route path="/new-quote" element={<NewQuote/>}/>
      <Route path="*" element={<NotFound/>}/>
     </Routes>
    </Layout>
  );
};

export default App;


///quotes/:quotesId path