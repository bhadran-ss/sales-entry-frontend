import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setHeaderFields } from "../Redux/HeaderSlice";
import { selectTotalAmount } from "../Redux/DetailSlice";

const Header = () => {
  const dispatch = useDispatch();
  const header = useSelector((state) => state.header);
  const totalAmount = useSelector(selectTotalAmount);

  useEffect(() => {
    dispatch(setHeaderFields({ field: "acAmt", value: totalAmount }));
  }, [totalAmount, dispatch]);

  const handleDateChange = (e) => {
    const selectedDate = new Date(e.target.value);
    const cutoffDate = new Date("2023-03-01");

    if (selectedDate >= cutoffDate) {
      alert("Date must be before march 2023");
      setVrDate("");
    } else {
      dispatch(setHeaderFields({ field: "vrDate", value: e.target.value }));
    }
  };
  return (
    <div className="relative w-[1000px] mx-auto border-2 border-black bg-white border-b-0 ">
      <div className="bg-yellow-400 text-center font-bold py-2 border-b-2 border-black">
        Header
      </div>

      <div className="grid grid-cols-6 items-center gap-2 border-b border-black p-2">
        <label className="font-semibold">Vr NO:-</label>
        <input
          type="number"
          className="border border-black px-2 py-1 w-full"
          value={header.vrNo}
          max="2023-01-31"
          onChange={(e) => {
            dispatch(
              setHeaderFields({ field: "vrNo", value: Number(e.target.value) })
            );
          }}
        />

        <label className="font-semibold">Vr Date:-</label>
        <input
          type="date"
          className="border border-black px-2 py-1 w-full"
          value={header.vrDate}
          onChange={handleDateChange}
        />

        <label className="font-semibold">Status</label>
        <select
          value={header.status}
          onChange={(e) =>
            dispatch(
              setHeaderFields({ field: "status", value: e.target.value })
            )
          }
        >
          <option value="">-- Select Status --</option>
          <option value="A">Active</option>
          <option value="I">Inactive</option>
        </select>
      </div>

      <div className="grid grid-cols-6 items-center gap-2 border-b border-black p-2">
        <label className="font-semibold">Ac Name:</label>
        <input
          type="text"
          className="border border-black px-2 py-1 col-span-3 w-full"
          value={header.acName}
          onChange={(e) => {
            dispatch(
              setHeaderFields({ field: "acName", value: e.target.value })
            );
          }}
        />

        <label className="font-semibold">Ac Amt</label>
        <input
          type="text"
          value={header.acAmt}
          className="border border-black px-2 py-1 w-full text-right"
          readOnly
        />
      </div>
    </div>
  );
};

export default Header;
