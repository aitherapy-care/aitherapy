import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faBars } from "@fortawesome/free-solid-svg-icons";

const HamburgerMenu = () => {
  return (
    <>
      <input type="checkbox" className="drawer-toggle" id="sidebar" />
      <label htmlFor="sidebar" className='flex justify-center items-center md:hidden'>
        <FontAwesomeIcon
          className="text-primary text-xl sm:text-2xl hover:cursor-pointer swap-on"
          icon={faBars}
        ></FontAwesomeIcon>
      </label>
    </>
  );
};

export default HamburgerMenu;
