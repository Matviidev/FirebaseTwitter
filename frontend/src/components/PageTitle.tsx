import { useLocation } from "react-router-dom";

function PageTitle() {
  const { pathname } = useLocation();
  const menuItems = [
    { title: "For you", to: "/" },
    { title: "Search Posts", to: "/search" },
    { title: "Create Post", to: "/create" },
    { title: "Profile", to: "/profile" },
    { title: "Settings", to: "/settings" },
  ];
  const currentTitle = menuItems.find((item) => item.to === pathname);
  if (currentTitle)
    return (
      <h1 className="text-center font-bold text-3xl mb-6">
        {currentTitle.title}
      </h1>
    );
  return null;
}

export default PageTitle;
