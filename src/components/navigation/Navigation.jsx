import React from 'react'
import { NavLink, useNavigate} from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../../contexts/AuthContext'
import { PERMISSIONS } from '../../constants/permissions'

const Navigation = () => {
    const {user, logout} = useContext(AuthContext);
   const navigate = useNavigate();



  return (
    <nav>
    <div>
     {user.permissions.includes(PERMISSIONS.VIEW_DASHBOARD) && <NavLink to='/'>Dashboard</NavLink>}
     {user.permissions.includes(PERMISSIONS.VIEW_USERS) && <NavLink to='/users'>Users</NavLink>}
     {user.permissions.includes(PERMISSIONS.VIEW_REPORTS) && <NavLink to='/reports'>Reports</NavLink>}
     {user.permissions.includes(PERMISSIONS.ACCESS_ADMIN_PANEL) && <NavLink to='/admin'>Admin Panel</NavLink>}
    </div>
     
     
     <div>
        <span>Hello, {user?.username}</span>
        <button onClick={()=>{logout(); navigate('/login')}}>Logout</button>
     </div>

    </nav>
  )
}

export default Navigation