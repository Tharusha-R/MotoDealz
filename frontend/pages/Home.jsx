import React, { useState, useRef, useEffect } from "react";
import Bg from "../src/assets/background.jpg";
import { ArrowRight } from "lucide-react";
import BlurCircle from "../components/BlurCircle";
import { motion, useScroll, useTransform } from "framer-motion";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import VehicleCard from "../components/vehicleCard"; // ensure path matches your project

const Home = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  const navigate = useNavigate();

  const [vehicles, setVehicles] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(null); // null = unknown, true/false = known

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/vehicles/lastfive");
        if (res.data.success) {
          setVehicles(res.data.vehicles);
        }
      } catch (error) {
        console.error("Error fetching vehicles", error);
      }
    };

    fetchVehicles();
  }, []);

  // ---------- Auth check on mount (cached)
  useEffect(() => {
    let mounted = true;
    const checkAuth = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/me", { withCredentials: true });
        if (!mounted) return;
        setIsLoggedIn(Boolean(res.data?.success));
      } catch (err) {
        if (!mounted) return;
        setIsLoggedIn(false);
      }
    };
    checkAuth();
    return () => {
      mounted = false;
    };
  }, []);
  // -------------------------------------------------

  // handle navigation to detail (uses cached auth; if unknown does a one-time check)
  const handleCardClick = async (id) => {
    // if we already know user is logged in / not logged in, act immediately
    if (isLoggedIn === true) {
      navigate(`/vehicle/${id}`);
      return;
    }
    if (isLoggedIn === false) {
      navigate("/login");
      return;
    }

    // isLoggedIn === null -> still checking, do a one-time auth check
    try {
      const res = await axios.get("http://localhost:5000/api/auth/me", { withCredentials: true });
      if (res.data?.success) {
        setIsLoggedIn(true);
        navigate(`/vehicle/${id}`);
      } else {
        setIsLoggedIn(false);
        navigate("/login");
      }
    } catch (err) {
      setIsLoggedIn(false);
      navigate("/login");
    }
  };

  return (
    <>
      <div ref={ref} className=" relative flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 h-screen ">
        <motion.div
          className=" absolute inset-0"
          style={{
            backgroundImage: `url(${Bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: "0.90",
            y,
            scale,
          }}
        ></motion.div>

        <motion.div
          style={{ y, scale }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className=" flex flex-col gap-4  z-20 mt-8   "
        >
          <h1 className=" text-5xl md:text-[70px] md:leading-18 font-semibold max-w-180">
            The Marketplace <br /> for Buying and Selling Vehicles
          </h1>
          <p className="max-w-md p-6 max-sm:p-2 rounded-3xl font-medium backdrop-blur-md bg-white/20 text-gray-700 ">
            MotoDealz makes it easy to find your next car, bike, or van, or sell your vehicle quickly and securely. Browse thousands of listings, compare prices, and connect directly with trusted buyers and sellers all in one place.
          </p>

          <button
            onClick={() => {
              navigate("/allvehicle");
              scrollTo(0, 0);
            }}
            className=" flex item center w-44 whitespace-nowrap text-sm px-6 py-3 gap-1 bg-red-500 hover:bg-red-700 transition rounded-full font-medium cursor-pointer  "
          >
            Explore Vehicles
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>

      <div className="px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden">
        <div className="relative flex items-center justify-between pt-20 pb-10 ">
          <BlurCircle top="10px" right="10px" />
          <h1 className=" relative z-20 text-black font-medium">All vehicle</h1>

          <div className="mr-16 relative z-20">
            <button
              onClick={() => {
                navigate("/allvehicle");
                scrollTo(0, 0);
              }}
              className="group flex items-center gap-2 text-sm text-black cursor-pointer "
            >
              View All
              <ArrowRight className="group-hover:translate-x-0.5 transition w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap max-sm:justify-center gap-8 mt-8 min-h-[300px] ">
          {vehicles.length === 0 ? (
            <p className="font-medium text-lg text-center ">No Vehicle found</p>
          ) : (
            vehicles.map((V) => (
              <VehicleCard
                key={V._id}
                vehicle={V}
                onClick={() => handleCardClick(V._id)} // secure navigation
              />
            ))
          )}
        </div>

        <div className="flex justify-center mt-20">
          <button
            onClick={() => {
              navigate("/allvehicle");
              scrollTo(0, 0);
            }}
            className="px-10 py-3 text-sm bg-blue-500 hover:bg-blue-700 transition rounded-md font-medium cursor-pointer"
          >
            Show more
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;
