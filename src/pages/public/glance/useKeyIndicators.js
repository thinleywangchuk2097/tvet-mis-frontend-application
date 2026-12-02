import { useEffect, useState } from "react";
import PublicPageService from "../../../api/services/internal/public/PublicPageService";

// Live "Key TVET indicators" (counted in the database), loaded once for the whole
// "TVET at a glance" section: [{ title, rows: [{ name, pub, pvt, total, subItems? }] }]
const useKeyIndicators = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    PublicPageService.getKeyIndicators().then((res) => {
      if (!active) return;
      setGroups(Array.isArray(res?.data) ? res.data : []);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return { groups, loading };
};

export default useKeyIndicators;
