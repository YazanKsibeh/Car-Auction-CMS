import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Links } from '../../helpers/Links';
import logo from '../../Assets/sideIcon.svg';
import Cookie from 'cookie-universal';
import { usePermissions } from '../../utils/PermissionsContext';

const Sidebar = ({ isOpen }) => {
  const cookie = Cookie();
  const location = useLocation();
  const [activeLink, setActiveLink] = useState(cookie.get('activeLink') || location.pathname);
  const [filteredLinks, setFilteredLinks] = useState(Links);

  const { permission } = usePermissions();

  const hasReadPermission = (requiredPermission) => {
    return permission.some((userPerm) => {
      const [requiredBase, requiredType] = requiredPermission.split('_');
      const [userBase, userType] = userPerm.split('_');
  
      
      return requiredBase === userBase && userType === 'READ';
    });
  };
  
  useEffect(() => {
    if (permission) {
      const filtered = Links.filter((link) => {
        
        if (!link.permission) return true;
  
        
        return link.permission.some((perm) => hasReadPermission(perm));
      });
  
      setFilteredLinks(filtered);
    }
  }, [permission]);
  
  

  useEffect(() => {
    const currentPath = location.pathname;
    setActiveLink(currentPath);
    cookie.set('activeLink', currentPath);
  }, [location]);

  const handleLinkClick = (path) => {
    setActiveLink(path);
    cookie.set('activeLink', path);
  };

  return (
    <div
      className={`fixed overflow-auto shadow-md lg:relative z-40 lg:z-auto transition-all duration-300 transform ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      } lg:translate-x-0 w-64 bg-[#F3F3F3] text-[#2B2B2B] h-full flex flex-col justify-between`}
    >
      <div>
        <div className="flex items-center justify-center p-6 ">
          <img src={logo} alt="logo" className="w-[10rem]" style={{ mixBlendMode: 'darken' }} />
        </div>
        <ul className="mt-4 space-y-4 text-center flex flex-col">
          {filteredLinks.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => handleLinkClick(item.path)}
              className={`py-2 px-4 transition-all duration-200 cursor-pointer ${
                activeLink === item.path ? 'bg-[#297EFF] text-white rounded-[5px] font-bold' : 'hover:bg-[#297EFF] hover:text-white rounded-[5px]'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </ul>
      </div>

      <div className="my-5">
        <p className="text-gray-400 text-center">Copyright © 2022</p>
        <p className="text-gray-400 text-center">All Rights Reserved</p>
      </div>
    </div>
  );
};

export default Sidebar;
