import NavBarButton from "./NavBarButton.jsx";
import NavBarResponsiveButton from "./NavBarResponsiveButton.jsx";
import NavBarIcon from "./NavBarIcon.jsx";

const NavBar = () => {
    return (
        <nav className="bg-white border-gray-200">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <NavBarIcon/>
                <NavBarResponsiveButton/>
                <div className="hidden w-full md:block md:w-auto" id="navbar-default">
                    <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white">

                        <NavBarButton buttonName='Home'/>
                        <NavBarButton buttonName='About'/>
                        <NavBarButton buttonName='Contact'/>
                        <NavBarButton buttonName='Services'/>

                    </ul>
                </div>
            </div>
        </nav>

    );
};

export default NavBar;