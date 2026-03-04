import * as React from 'react'
import { Provider } from 'react-redux'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { store } from './app/store'

const cointainer=document.getElementById('root')
if(cointainer){
  const root = createRoot(cointainer);
  root.render(
    <Provider store={store}>
       <App/>
    </Provider>
  )
}else{
  throw new Error("Error")
}
