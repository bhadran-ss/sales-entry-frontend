import React, { useState } from "react";
import Header from "../Components/Header";
import Details from "../Components/Details";
import ActionButtons from "../Components/ActionButtons";
import VoucherPrint from "../Components/VoucherPrint";

const Home = () => {
  const [showPrint, setShowPrint] = useState(false);
  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => {
      window.print();
      setShowPrint(false);
    }, 100);
  };

  return (
    <div className="flex w-full h-screen bg-gray-100 gap-0">
      {showPrint ? (
        <VoucherPrint />
      ) : (
        <>
          <div className="flex-1 p-1">
            <Header />
            <Details />
          </div>
          <div className="w-32 mt-3">
            <ActionButtons onPrint={handlePrint} />
          </div>
        </>
      )}
    </div>
  );
};

export default Home;
