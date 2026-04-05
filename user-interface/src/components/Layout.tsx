
import { Link } from 'react-router-dom'
const Layout = ({children}) => {
  return (
    <>
     <div className="row">
      
        <div style={{minHeight:700}} className="col-sm-3 border border-3 text-center bg-dark">
          <Link style={{height:40,width:200}} className='btn btn-danger text-light mb-3 mt-3' to="">UserForms</Link><br />
          <Link style={{height:40,width:200}} className='btn btn-danger text-light mb-3 mt-3' to="/register">RegistrationForm</Link><br />
          <Link style={{height:40,width:200}} className='btn btn-danger text-light mb-3 mt-3' to="/login">LoginForm</Link><br />
          <Link style={{height:40,width:200}} className='btn btn-danger text-light mb-3 mt-3' to="/create">createForm</Link><br />
          <Link style={{height:40,width:200}} className='btn btn-danger text-light mb-3 mt-3' to="/edit">updateForm</Link><br />
          
          <Link style={{height:40,width:200}} className='btn btn-danger text-light mb-3 mt-3' to="/">Logout</Link>

        </div>
        <div style={{minHeight:700}} className="col-sm-9">
          <h1 className='bg-dark text-light text-center'>main header page</h1>
         <div className="col-sm-12">{children}</div>
        </div>
     </div>
    </>
  )
}

export default Layout
