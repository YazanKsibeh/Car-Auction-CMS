import { useEffect, useState } from 'react';
import Sidebar from '../bars/Sidebar'
import { Outlet, useLocation } from 'react-router-dom';
import Topbar from '../bars/Topbar';

const Layout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [id, setId] = useState('');

  const location = useLocation();
  const lastSegment = location.pathname.split('/').pop();
  const pathnameSegments = location.pathname;
  const idPattern = /\d+$/;

  useEffect(()=>{
    if (idPattern.test(pathnameSegments)){
      const id = pathnameSegments.match(idPattern)[0];
      setId(id)
    }else{
      setId('')
    }
  },[pathnameSegments])


  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="flex h-screen">
      <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
      
      <div className="flex-1 flex flex-col">
        <Topbar toggleSidebar={toggleSidebar} />
        
        <div className={`${(lastSegment === 'manufacturers' || lastSegment === 'categories'|| id || lastSegment === 'banks'|| lastSegment === 'tables') ? 'pb-8' : 'py-8'}  px-4 flex-1 overflow-y-auto`} style={{
                background: "linear-gradient(to bottom, #F3F3F3, #E1E1E1)",
                boxShadow:'0 2px 10px 5px rgba(0, 0, 0, 0.1)'
              }}>
          <Outlet className='w-full'/>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
    </div>
  );
};

export default Layout;
