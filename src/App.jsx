
import './App.css'
import * as React from 'react'
import {useGetAllCoursesQuery} from './services/base'
import { useEffect } from "react"

function App() {
   const { data, error, isLoading } = useGetAllCoursesQuery()
 useEffect(() => {
  if (data) {
    console.log("Courses received:", data)
  }
}, [data])
  return (
    <div>
      {
        error? (<> Oh no,there was an error</>
        ):isLoading?(<>Loading ...</>):data?(
          <>
          {
            data.map((course)=>(
              <div key={course.id}>
                 <h3>{course.description}</h3>
              </div>
            ))
          }
          </>
        )

     :null}
    </div>
      
  )
}

export default App
