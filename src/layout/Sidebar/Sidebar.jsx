import "./Sidebar.css";
import { personsImgs } from "../../utils/images";
import { navigationLinks } from "../../data/data";

const Sidebar = () => {
  return (
    <div className={`sidebar`}>
      <div className={`user-info`}>
        <div className={`info-img img-fit-cover`}>
          <img src={personsImgs.person_creator} alt="profile image" />
        </div>
        <span className={`info-name`}>Bala</span>
      </div>
      <nav className={`navigation`}>
        <ul className={`nav-list`}>
          {navigationLinks.map((link) => (
            <li className={`nav-item`} key={link.id}>
              <a href="#" className={`nav-link`}>
                <img
                  src={link.image}
                  className={`nav-link-icon`}
                  alt={`${link.title} icon`}
                />
                <span className="nav-link-text">{link.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
