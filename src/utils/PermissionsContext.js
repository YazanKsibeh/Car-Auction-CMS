import { createContext, useState, useContext } from "react";
import Cookie from 'cookie-universal'
export const Perm = createContext();

function Permcontext({children}) {
  const cookie=Cookie()
  const initialPermission=cookie.get('permissions')

  const [permission, setPermission] = useState(initialPermission);


  return (
    <Perm.Provider value={{permission, setPermission}}>
      {children}
    </Perm.Provider>
  );
}

export default Permcontext;

export const usePermissions = () => {
  return useContext(Perm);
};