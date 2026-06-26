import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddForm from "./pages/AddForm";
import EditForm from "./pages/EditForm";

function App() {
 
    return (
        <Routes>
            <Route path = "/" element = {<Home/>}/>
            <Route path = "/add/:roomId" element = {<AddForm/>}/>
            <Route path = "/edit/:id" element = {<EditForm/>}/>
        </Routes>
    );

}

export default App;
 

