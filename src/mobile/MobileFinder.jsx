import React from "react";
import MobileWrapper from "../hoc/MobileWrapper";
import MobileWindowHeader from "../components/MobileWindowHeader";
import useLocationStore from "../store/location";
import useWindowStore from "../store/window";
import { useToggleApp } from "../hooks/useToggleApp";
import { locations } from "../constants";
import BreadCrumb from "../components/BreadCrumb";

const ID = "finder";

const Finder = () => {
  const rootLocation = Object.values(locations);

  const {
    setActiveLocation,
    activeLocation,
    locationHistory,
    addLocationToHistory,
    popLocationFromHistory,
    setLocationHistory,
  } = useLocationStore();

  const { openWindow, setLocationStatus, windows } = useWindowStore();

  const { hasActiveLocation } = windows.finder;
  const { toggleApp } = useToggleApp();

  const currentLocation = hasActiveLocation ? activeLocation.children : rootLocation;

  const handleGoBack = () => {

    const prevLocation = locationHistory[locationHistory.length - 2];
    if (locationHistory.length === 1) {
      setLocationHistory([]);
      setLocationStatus("finder", false);
      setActiveLocation(locations.work);
      return;
    } else if (locationHistory.length === 0) {
      toggleApp("finder");
      return;
    }


    popLocationFromHistory();
    setActiveLocation(prevLocation);

  };

  const handleOpenItem = (item) => {
    setLocationStatus("finder", true);
    if (item.fileType === "pdf") return openWindow("resume");
    if (item.kind === "folder") {
      setActiveLocation(item);
      addLocationToHistory(item);
      return;
    }
    if (["fig", "url"].includes(item.fileType) && item.href)
      return window.open(item.href);

    toggleApp(`${item.fileType}${item.kind}`, item);
  };

  const handleBreadCrumbClick = (item, isRoot) => {
    if (isRoot) {
      setLocationHistory([]);
      setLocationStatus("finder", false);
      setActiveLocation(locations.work);
    } else {
      setLocationStatus("finder", true);
      const locationIndex = locationHistory.findIndex(
        (location) => location.id === item.id,
      );
      const newHistory = locationHistory.slice(0, locationIndex);
      setLocationHistory(newHistory);
      handleOpenItem(item);
    }

   
  };

  const locationName =  !hasActiveLocation ? "Portfolio" : activeLocation?.name;

  return (
    <>
      <MobileWindowHeader
        id={ID}
        title={locationName}
        onGoBack={handleGoBack}
      />
      {locationHistory.length > 0 && (
        <BreadCrumb
          handleClick={handleBreadCrumbClick}
          history={locationHistory}
          root="Portfolio"
        />
      )}
      <div className="finder-gallery">
        <ul>
          {currentLocation?.map((item) => (
            <li onClick={() => handleOpenItem(item)} key={item.id}>
              <div className="finder-item">
                <img
                  alt={item.kind}
                  className="file-icon"
                  src={item.kind === "folder" ? "/images/folder.png" : item.icon}
                />
                <p className="item-name">{item.name}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const MobileFinder = MobileWrapper(Finder, "mobile-finder", ID);

export default MobileFinder;
