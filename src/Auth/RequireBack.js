import Cookie from 'cookie-universal'
import { Outlet, useNavigate } from 'react-router-dom';
import { Perm } from '../utils/PermissionsContext';
import { useContext } from 'react';
import { Links } from '../helpers/Links';

function Requireback() {
    const cookie=Cookie();
    const token=cookie.get('token')
    const nav=useNavigate()
    const isSuperAdmin=cookie.get('isSuperAdmin')
  const { permission } = useContext(Perm);


    const HandelRedirect=()=>{
      if(isSuperAdmin){
        cookie.set('activeLink', 'لوحة التحكم');
        window.location.pathname = '/dashboard/actions'
      }else{
        
        Links.some((link) => {
          return permission.some((fet) => {
            return link.permission.some((perm) => {
              
              const [linkBase, linkType] = perm.split('_');
              const [fetBase, fetType] = fet.split('_');
        
             
              if (linkBase === fetBase && fetType === 'READ') {
                window.location.pathname = link.path;
                cookie.set('activeLink', link.name);
                return true; 
              }
              return false;
            });
          });
        });
        
      }
    }
    
  return (
    <>
        {token ? HandelRedirect():<Outlet/>}
        
    </>
  )
}

export default Requireback