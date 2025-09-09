import React from 'react'
import Company from'./components/company/Company.js'
import'./App.css'

const App = () => {

  const departments=['Engineering','HR','Sales']

  return (
    <div>
      <h2 className='som'>props</h2>
        <div className='com'>
      <Company  CompanyName="Google" details="you can search for anything" departments={departments}      />
      <Company CompanyName="YouTube" details="you can search for vedios" departments={departments}  />
      </div>
      <div className='com'>
      <Company CompanyName="Meta" details="you can see soacial media platform"departments={departments}    />
      <Company><h4>"Hello"</h4></Company>
       </div>
    </div>
  )
}

export default App

