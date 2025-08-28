import React from 'react'
import PermissionGate from '../components/rbac/PermissionGate'
import { PERMISSIONS } from '../constants/permissions'

const Users = () => {
  return (
    <>
    <PermissionGate permission = {PERMISSIONS.VIEW_USERS}>
    <h1>Users Page</h1>
    <p>List of users</p>
    </PermissionGate>
    </>
    
  )
}

export default Users