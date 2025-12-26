import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { GetStart } from "./components/GetStart";
import { OrderMenu } from "./components/OrderMenu";
import "bootstrap/dist/css/bootstrap.min.css";

const App=()=>{
return(
<BrowserRouter>
<Routes>
<Route path="/:tableId" element={<GetStart/>}/>
<Route path="/" element={<GetStart/>}/>
<Route path="/ordermenu/:tableId" element={<OrderMenu/>}/>
</Routes>
</BrowserRouter>
);
};

export default App;
