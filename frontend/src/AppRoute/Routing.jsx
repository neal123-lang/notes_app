
import React from 'react'

import {Routes, Route} from "react-router-dom"
import NotesList from '../pages/NotesList'
import AddNote from '../pages/AddNote'
import ViewNote from '../pages/ViewNote'

const Routing = () => {
  return (
    <div>
        <Routes>
            <Route path = "/" element = {<NotesList /> } />
            <Route path = "/add-note" element = {<AddNote /> } />
            <Route path = "/edit/:id" element = {<AddNote /> } />
            <Route path = "/view/:id" element = {<ViewNote /> } />
        </Routes>
    </div>
  )
}

export default Routing