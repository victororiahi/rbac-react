import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../contexts/AuthContext'

const PermissionGate = ({permission, children}) => {
const {user} = useContext(AuthContext);

if (!user || !user.permissions.includes(permission)) 
{
return null;
}

  return (
    <>{children}</>
  )
}

export default PermissionGate