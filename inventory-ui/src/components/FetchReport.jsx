import React, { useEffect, useState } from "react";

import {
    getVendors,
    getPurchaseReport
} from "../services/ApiService";

function FetchReport() {

    const [vendors, setVendors] = useState([]);

    const [reportList, setReportList] = useState([]);

    const [errors, setErrors] = useState({});

    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState({

        vendorName: "",

        fromDate: "",

        toDate: ""

    });

    useEffect(() => {

        loadVendors();

    }, []);

    const loadVendors = async () => {

        try {

            const response = await getVendors();

            setVendors(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleChange = (event) => {

        const { name, value } = event.target;

        setSearch({

            ...search,

            [name]: value

        });

        setErrors({

            ...errors,

            [name]: ""

        });

    };

    const validate = () => {

        let validationErrors = {};

        if (!search.vendorName)

            validationErrors.vendorName = "Vendor Name is required";

        if (!search.fromDate)

            validationErrors.fromDate = "From Date is required";

        if (!search.toDate)

            validationErrors.toDate = "To Date is required";

        if (
            search.fromDate &&
            search.toDate &&
            new Date(search.fromDate) > new Date(search.toDate)
        ) {

            validationErrors.toDate =
                "To Date should be greater than or equal to From Date";

        }

        setErrors(validationErrors);

        return Object.keys(validationErrors).length === 0;

    };

    const fetchReport = async () => {

        if (!validate()) {

            return;

        }

        try {

            setLoading(true);

            const response = await getPurchaseReport(search);

            setReportList(response.data);

        }

        catch (error) {

            console.log(error);

            alert("Unable to fetch report.");

        }

        finally {

            setLoading(false);

        }

    };

        return (

        <div>

            <h2>Vendor Wise Purchase Report</h2>

            <hr />

            <div className="form-grid">

                {/* Vendor */}

                <div className="form-group">

                    <label>Vendor Name</label>

                    <select
                        name="vendorName"
                        value={search.vendorName}
                        onChange={handleChange}
                    >

                        <option value="">
                            Select Vendor
                        </option>

                        {
                            vendors.map((vendor) => (

                                <option
                                    key={vendor.vendorId}
                                    value={vendor.vendorName}
                                >
                                    {vendor.vendorName}
                                </option>

                            ))
                        }

                    </select>

                    <span className="error">
                        {errors.vendorName}
                    </span>

                </div>

                {/* From Date */}

                <div className="form-group">

                    <label>From Date</label>

                    <input
                        type="date"
                        name="fromDate"
                        value={search.fromDate}
                        onChange={handleChange}
                    />

                    <span className="error">
                        {errors.fromDate}
                    </span>

                </div>

                {/* To Date */}

                <div className="form-group">

                    <label>To Date</label>

                    <input
                        type="date"
                        name="toDate"
                        value={search.toDate}
                        onChange={handleChange}
                    />

                    <span className="error">
                        {errors.toDate}
                    </span>

                </div>

            </div>

            <button
                className="saveBtn"
                onClick={fetchReport}
            >
                Fetch Report
            </button>

            <br /><br />

            {

                loading &&

                <h3>Loading Report...</h3>

            }

            {

                !loading && reportList.length > 0 &&

                <table>

                    <thead>

                        <tr>

                            <th>Purchase Id</th>

                            <th>Transaction Id</th>

                            <th>Vendor</th>

                            <th>Category</th>

                            <th>Material Type</th>

                            <th>Brand</th>

                            <th>Unit</th>

                            <th>Quantity</th>

                            <th>Amount</th>

                            <th>Date</th>

                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            reportList.map((purchase) => (

                                <tr key={purchase.purchaseId}>

                                    <td>{purchase.purchaseId}</td>

                                    <td>{purchase.transactionId}</td>

                                    <td>{purchase.vendorName}</td>

                                    <td>{purchase.materialCategoryId}</td>

                                    <td>{purchase.materialTypeId}</td>

                                    <td>{purchase.brandName}</td>

                                    <td>{purchase.unitId}</td>

                                    <td>{purchase.quantity}</td>

                                    <td>{purchase.purchaseAmount}</td>

                                    <td>

                                        {
                                            purchase.purchaseDate
                                                ? purchase.purchaseDate.substring(0,10)
                                                : ""
                                        }

                                    </td>

                                    <td>{purchase.status}</td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            }

            {

                !loading &&

                reportList.length === 0 &&

                <p
                    style={{
                        textAlign: "center",
                        marginTop: "20px",
                        color: "#666"
                    }}
                >
                    No Records Found
                </p>

            }

        </div>

    );

}

export default FetchReport;