import { useDispatch, useSelector } from "react-redux";
import { clearHeaderFields } from "../Redux/HeaderSlice";
import { addRow, clearRows } from "../Redux/DetailSlice";
import {
  validateDetailData,
  validateHeaderData,
} from "../service/validateData";
import axios from "axios";
import { useEffect, useState } from "react";

export default function ActionButtons({onPrint}) {
  const dispatch = useDispatch();
  const header = useSelector((state) => state.header);
  const rows = useSelector((state) => state.detail.rows);
  const [headers, setHeaders] = useState([]);
  useEffect(() => {
    async function fetchHeaders() {
      try {
        const response = await axios.get("http://5.189.180.8:8010/header");
        setHeaders(response.data);
      } catch (error) {
        console.log("Error caught while getting headers:", error);
      }
    }
    fetchHeaders();
  }, []);

  async function handleSave() {
    const headerValidation = validateHeaderData(header, headers);
    const detailValidation = validateDetailData(rows);
    if (!headerValidation.isValid || !detailValidation.isValid) {
      console.log("Validation failed");
      console.log("Header Errors:", headerValidation.errors);
      console.log("Detail Errors:", detailValidation.errors);
      alert("Please fix validation errors before saving.");
      return;
    }
    const postData = {
      header_table: {
        vr_no: Number(header.vrNo),
        vr_date: header.vrDate.split("T")[0],
        ac_name: header.acName,
        ac_amt: header.acAmt,
        status: header.status,
      },
      detail_table: rows.map((row, index) => ({
        vr_no: Number(header.vrNo),
        sr_no: index + 1,
        item_code: row.itemCode,
        item_name: row.itemName,
        description: row.description,
        qty: Number(row.qty),
        rate: Number(row.rate),
      })),
    };

    try {
      const response = await axios.post(
        "http://5.189.180.8:8010/header/multiple",
        postData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      alert("Data saved successfully!");
      onPrint();
    } catch (error) {
      console.error("Save failed:", error);
    }
  }

  
  return (
    <div className="flex flex-col gap-2 w-30">
      <button
        onClick={() => {
          dispatch(clearHeaderFields());
          dispatch(clearRows());
        }}
      >
        New
      </button>
      <button onClick={() => dispatch(addRow())}>Insert</button>
      <button onClick={handleSave}>Save</button>
      <button className="print:hidden" onClick={onPrint}>
        Print
      </button>{" "}
    </div>
  );
}
