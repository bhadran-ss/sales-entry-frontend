import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRow, removeRow, updateRow } from "../Redux/DetailSlice";
import axios from "axios";

const Details = () => {
  const rows = useSelector((state) => state.detail.rows);
  const dispatch = useDispatch();
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios
      .get("http://5.189.180.8:8010/item")
      .then((res) => setItems(res.data))
      .catch((err) => console.error("Error fetching items:", err));
  }, []);
  return (
    <div className="relative w-[1000px] mx-auto border-2 border-black border-t-0 ">
      <p className="bg-yellow-200 text-center font-bold  border-b-2 border-black">
        Details
      </p>
      <div className="grid grid-cols-14 mx-auto border-b border-black bg-gray-400 font-semibold">
        <div className="p-2 border-r border-black">Sl No</div>
        <div className="p-2 border-r border-black col-span-2">Item Code</div>
        <div className="p-2 border-r border-black col-span-3">Item Name</div>
        <div className="p-2 border-r border-black col-span-4">Description</div>
        <div className="p-2 border-r border-black">Qty</div>
        <div className="p-2 border-r border-black">Rate</div>
        <div className="p-2 border-r border-black">Amount</div>
      </div>
      {rows.map((r) => (
        <div className="grid grid-cols-14 border-b border-black " key={r.slNo}>
          <div className="p-2 border-r border-black text-center">{r.slNo}</div>
          <select
          className="p-2 border-r border-black col-span-2"
            value={r.itemCode}
            onChange={(e) => {
              const selectedCode = e.target.value;
              const selectedItem = items.find(
                (i) => i.item_code === selectedCode
              );

              dispatch(
                updateRow({
                  slNo: r.slNo,
                  field: "itemCode",
                  value: selectedCode,
                })
              );

              dispatch(
                updateRow({
                  slNo: r.slNo,
                  field: "itemName",
                  value: selectedItem ? selectedItem.item_name : "",
                })
              );
            }}
          >
            <option value="">-- Select Item --</option>
            {items.map((item) => (
              <option key={item.item_code} value={item.item_code}>
                {item.item_code}
              </option>
            ))}
          </select>
          <input
            type="text"
            className="p-2 border-r border-black col-span-3"
            value={r.itemName || ""}
            readOnly
          />

          <input
            type="text"
            className="p-2 border-r border-black col-span-4"
            value={r.description || ""}
            onChange={(e) =>
              dispatch(
                updateRow({
                  slNo: r.slNo,
                  field: "description",
                  value: e.target.value,
                })
              )
            }
          />

          <input
            type="number"
            className="p-2 border-r border-black "
            value={r.qty || ""}
            onChange={(e) =>
              dispatch(
                updateRow({
                  slNo: r.slNo,
                  field: "qty",
                  value: Number(e.target.value),
                })
              )
            }
          />
          <input
            type="number"
            className="p-2 border-r border-black onchange"
            value={r.rate || ""}
            onChange={(e) =>
              dispatch(
                updateRow({
                  slNo: r.slNo,
                  field: "rate",
                  value: Number(e.target.value),
                })
              )
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                dispatch(addRow());
              }
            }}
          />
          <div className="p-2 border-r border-black text-right">{r.amount}</div>
          <button
            onClick={() => dispatch(removeRow(r.slNo))}
            className="bg-red-700"
          >
            X
          </button>
        </div>
      ))}
    </div>
  );
};

export default Details;
