import { Routes, Route } from "react-router-dom";

import List from "../Notes/Pages/List";
import AddNote from "../Notes/Pages/AddNote";
import View from "../Notes/Pages/View";




function AppRoute() {
  return (
    <Routes>
      <Route path="/" element={<List />} />
      <Route path="/addnote" element={<AddNote />} />
      <Route path="/view/:id" element={<View />} />
    </Routes>
  );
}

export default AppRoute;
