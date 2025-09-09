import'./department.css'

function Department({departments=[],children}) {
  return (
    <div className="dept">
      {children}
      <ul>
      
        {departments.map((item,index)=>{
         return<li key={index}><b>{item}</b></li>

        })}
      </ul>
    </div>
  )
}
export default Department
