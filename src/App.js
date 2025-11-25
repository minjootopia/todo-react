import { BrowserRouter, Route, Routes } from "react-router-dom";
import Day from "./component/Day";
import DayList from "./component/DayList";
import Header from "./component/Header";
import Error404Page from "./component/Error404Page";

function App() {
  return (
    <BrowserRouter> 
      <div className="App">
          <Header/>
          <Routes>
            <Route exact path="/" element={ <DayList/> } />
            <Route path="/day/:param_day" element={ <Day/> } />
            <Route path="/*" element={<Error404Page />} />
          </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
