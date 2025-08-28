import React from 'react'
import PermissionGate from '../components/rbac/PermissionGate'
import { PERMISSIONS } from '../constants/permissions'


const Reports = () => {
  return (
    <>
    <PermissionGate permission = {PERMISSIONS.VIEW_REPORTS}>
    <h1>Reports Page</h1>
    <p>Confidential Reports</p>

    </PermissionGate>
    </>
    
  )
}

export default Reports