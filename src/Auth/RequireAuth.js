import Cookie from 'cookie-universal'
import { Navigate, Outlet, useNavigate } from 'react-router-dom';

function RequireAuth() {
    const cookie=Cookie();
    const token=cookie.get('token')
    const nav=useNavigate()

    // Demo mode - allow access even without real token
    const isDemoMode = true; // Set to true when backend is offline
    const hasDemoAccess = isDemoMode && token; // In demo mode, we just check if token exists (can be mock token)

    return (
        <>
            {token || hasDemoAccess ? <Outlet/> : <Navigate to={'/'} replace={true}/>}
        </>
    )
}

export default RequireAuth