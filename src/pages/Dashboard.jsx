import React from 'react'
import PermissionGate from '../components/rbac/PermissionGate'
import { PERMISSIONS } from '../constants/permissions'

const Dashboard = () => {
  return (
   <>
   <PermissionGate permission = {PERMISSIONS.VIEW_DASHBOARD}>
    
    <h1>Dashboard Page</h1>
    <p>Welcome to the dashboard</p>

   </PermissionGate>
    
   </>
     )
}

export default Dashboard