import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { faBars } from '@fortawesome/free-solid-svg-icons';

const HamburgerMenu = () => {
  return (
    <>
      <input type="checkbox" className="drawer-toggle" id="sidebar" />
      <label
        htmlFor="sidebar"
        className="flex items-center justify-center md:hidden"
      >
        <FontAwesomeIcon
          className="swap-on text-xl text-primary hover:cursor-pointer sm:text-2xl"
          icon={faBars}
        ></FontAwesomeIcon>
      </label>
    </>
  );
};

export default HamburgerMenu;
