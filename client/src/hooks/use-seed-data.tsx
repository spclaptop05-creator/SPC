import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/queryClient";

export function useSeedData() {
  const [isSeeded, setIsSeeded] = useState(false);

  useEffect(() => {
    const checkAndSeed = async () => {
      const seeded = localStorage.getItem("demo-data-seeded");
      
      if (!seeded) {
        try {
          await apiRequest("/api/seed-data", { method: "POST" });
          localStorage.setItem("demo-data-seeded", "true");
          setIsSeeded(true);
        } catch (error) {
          console.error("Failed to seed data:", error);
        }
      } else {
        setIsSeeded(true);
      }
    };

    checkAndSeed();
  }, []);

  return isSeeded;
}
