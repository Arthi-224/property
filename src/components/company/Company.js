import Rough from './Rough.js'
import'./company.css'
import Department from '../department/Department.js';

function Company (props){


  const  {CompanyName='unknown comapany',
  details='no details available',children,departments,
     } =props;

  



  return (
    <div className='details'>
      
      <h2>Company Name:<span>{CompanyName}</span></h2>
      <p>{details}</p>
      <Rough greeting="company"/>
       {children}

       <button className='primary-btn' >Select {CompanyName}</button>
       <Department  departments={departments}><h5>DEPARTMENTS:</h5></Department>





    </div>
  )
}






export default Company
