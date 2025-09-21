import { faBars } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const HamburgerMenu = () => {
  return (
    <>
      <input type="checkbox" className="drawer-toggle" id="sidebar" />
      <label
        htmlFor="sidebar"
        className="flex items-center justify-center lg:hidden"
      >
        <FontAwesomeIcon
          className="swap-on text-primary text-xl hover:cursor-pointer sm:text-2xl"
          icon={faBars}
        ></FontAwesomeIcon>
      </label>
    </>
  );
};

export default HamburgerMenu;
