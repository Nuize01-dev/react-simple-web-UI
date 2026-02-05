import PropTypes from "prop-types";
const NavBarButton = ({buttonName}) => {
    return (
        <li>
            <a href="#"
               className="navbar-button">{buttonName}</a>
        </li>
    );
};

NavBarButton.propTypes = {
    buttonName : PropTypes.string.isRequired
}
export default NavBarButton;