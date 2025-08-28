export const validateHeaderData = (headerData, headersData) => {
  const errors = {};
  if (!headerData.vrNo) {
    errors.vrNo = "Voucher No is required";
  } else if (typeof headerData.vrNo !== "number") {
    console.log(typeof headerData.vrNo);
    errors.vrNo = "Voucher No must be a number";
  }else{
    const existingHeader = headersData.find(item => item.vr_no === headerData.vrNo);
    if (existingHeader) {
      alert("Voucher No already exists");
    }
  }
  if (!headerData.vrDate) errors.vrDate = "Voucher Date is required";
  if (!headerData.acName) {
    errors.acName = "Account Name is required";
  } else if (typeof headerData.acName !== "string") {
    errors.acName = "Account Name must be a string";
  } else if (headerData.acName.length > 200) {
    errors.acName = "Account Name must be at most 200 characters long";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateDetailData = (detailRows) => {
  const errors = {};
  detailRows.forEach((row, index) => {
    if (!row.itemCode) {
      errors[`itemCode_${index + 1}`] = "Item Code is required";
    } else if (row.itemCode.length > 20) {
      errors[`itemCode_${index + 1}`] =
        "Item Code must be at most 20 characters long";
    } else if (typeof row.itemCode !== "string") {
      errors[`itemCode_${index + 1}`] = "Item Code must be a string";
    }
    if (!row.itemName) {
      errors[`itemName_${index + 1}`] = "Item Name is required";
    } else if (row.itemName.length > 200) {
      errors[`itemName_${index + 1}`] =
        "Item Name must be at most 200 characters long";
    } else if (typeof row.itemName !== "string") {
      errors[`itemName_${index + 1}`] = "Item Name must be a string";
    }

    if (!row.description) {
      errors[`description_${index + 1}`] = "Description is required";
    } else if (row.description.length > 3000) {
      errors[`description_${index + 1}`] =
        "Description must be at most 3000 characters long";
    } else if (typeof row.description !== "string") {
      errors[`description_${index + 1}`] = "Description must be a string";
    }

    if (row.qty == null || row.qty <= 0) {
      errors[`qty_${index + 1}`] = "Quantity must be positive";
    } else if (typeof row.qty !== "number" || isNaN(row.qty)) {
      errors[`qty_${index + 1}`] = "Quantity must be a number";
    } else {
      const [intPart, decimalPart = ""] = row.qty.toString().split(".");
      if (intPart.length > 15) {
        errors[`qty_${index + 1}`] =
          "Quantity exceeds maximum allowed digits (18, including decimals)";
      }
      if (decimalPart.length > 3) {
        errors[`qty_${index + 1}`] = "Quantity must have at most 3 decimals";
      }
    }

    if (row.rate == null || row.rate <= 0) {
      errors[`rate_${index + 1}`] = "Rate must be positive";
    } else if (typeof row.rate !== "number" || isNaN(row.rate)) {
      errors[`rate_${index + 1}`] = "Rate must be a number";
    } else {
      const [intPart, decimalPart = ""] = row.rate.toString().split(".");
      if (intPart.length > 16) {
        errors[`rate_${index + 1}`] =
          "Rate exceeds maximum allowed digits (18, including decimals)";
      }
      if (decimalPart.length > 2) {
        errors[`rate_${index + 1}`] = "Rate must have at most 2 decimals";
      }
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

