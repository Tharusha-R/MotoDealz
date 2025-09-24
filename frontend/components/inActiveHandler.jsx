import { useEffect, useRef } from "react";
import axios from "axios";
import toast from 'react-hot-toast';

const InactivityHandler = ({ onLogout }) => {
  const timerRef = useRef(null);
  const refreshRef = useRef(null);

  useEffect(() => {
    const INACTIVITY_LIMIT = 15 * 60 * 1000; // 15 minutes
    const REFRESH_INTERVAL = 14 * 60 * 1000; // 14 minutes


     const handleInactivity =  () => {
      toast(
        (t) => (
          <div>
          <div>You have been inactive for a while. Do you want to logout?</div>
          <div className=" mt-10 flex justify-end ">
            <button onClick={async ()=>{
              toast.dismiss(t.id);
              try {
                await axios.post("http://localhost:5000/api/auth/logout", {}, 
                  { withCredentials: true });  
              } catch (error) {
                console.error("Logout request failed:", err);
              }
              onLogout();
            }}
            className="py-6 px-12 cursor-pointer"
            >
              Ok
            </button>
            
            <button onClick={()=>{
              toast.dismiss(t.id);
              resetTimer();
            }}
            className="py-6 px-12 cursor-pointer"
            >Cancel</button>

          </div>
          </div>
        ),
        {
          duration:Infinity,
          position:"top-center",
          style:{ minWidth: "320px", padding: "16px" },
        }
      )
         
    };


      const resetTimer = () => {
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(handleInactivity, INACTIVITY_LIMIT);
    };


    
    const refreshToken = async () => {
      try {
        await axios.post(
          "http://localhost:5000/api/auth/refresh",
          {},
          { withCredentials: true }
        );
      } catch (error) {
        console.error("Token refresh failed:", error);
        onLogout();
      }
    };

    // Setup activity events
    const activityEvents = ["mousemove", "keydown", "scroll", "click"];
    activityEvents.forEach((event) =>
      window.addEventListener(event, resetTimer)
    );

    // Start timers
    resetTimer();
    refreshRef.current = setInterval(refreshToken, REFRESH_INTERVAL);

    return () => {
      clearTimeout(timerRef.current);
      clearInterval(refreshRef.current);
      activityEvents.forEach((event) =>
        window.removeEventListener(event, resetTimer)
      );
    };
  }, [onLogout]);

  return null;
};

export default InactivityHandler;
