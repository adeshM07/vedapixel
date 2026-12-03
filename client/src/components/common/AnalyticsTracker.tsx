import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { GA_ID } from "../../config/site";

const AnalyticsTracker = () => {
  const location = useLocation();

  useEffect(() => {
    window.gtag?.("config", GA_ID, {
      page_path: location.pathname,
    });
  }, [location]);

  return null;
};

export default AnalyticsTracker;