import React, { useEffect, useState } from "react";

import {
    getVendors,
    getCategories,
    getUnitsAndTypes,
    savePurchase
} from "../services/ApiService";

function PurchaseEntry() {

    const [vendors, setVendors] = useState([]);

    const [categories, setCategories] = useState([]);

    const [materialTypes, setMaterialTypes] = useState([]);

    const [units, setUnits] = useState([]);

    const [errors, setErrors] = useState({});

    const [message, setMessage] = useState("");

    const [purchase, setPurchase] = useState({

        vendorName: "",

        materialCategoryId: "",

        materialTypeId: "",

        brandName: "",

        unitId: "",

        quantity: "",

        purchaseAmount: "",

        purchaseDate: ""

    });

    useEffect(() => {

        loadVendors();

        loadCategories();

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

    const loadCategories = async () => {

        try {

            const response = await getCategories();

            setCategories(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const loadUnitsAndTypes = async (categoryId) => {

        try {

            const response = await getUnitsAndTypes(categoryId);

            setUnits(response.data.unitList);

            setMaterialTypes(response.data.materialTypeList);

        }

        catch (error) {

            console.log(error);

        }

    };

        const handleChange = async (event) => {

        const { name, value } = event.target;

        setPurchase({

            ...purchase,

            [name]: value

        });

        setErrors({

            ...errors,

            [name]: ""

        });

        if (name === "materialCategoryId") {

            if (value !== "") {

                await loadUnitsAndTypes(value);

            } else {

                setUnits([]);

                setMaterialTypes([]);

            }

        }

    };



    const validate = () => {

        let validationErrors = {};

        if (!purchase.vendorName)
            validationErrors.vendorName = "Vendor Name is required";

        if (!purchase.materialCategoryId)
            validationErrors.materialCategoryId = "Material Category is required";

        if (!purchase.materialTypeId)
            validationErrors.materialTypeId = "Material Type is required";

        if (!purchase.brandName)
            validationErrors.brandName = "Brand Name is required";

        if (!purchase.unitId)
            validationErrors.unitId = "Unit is required";

        if (!purchase.quantity)
            validationErrors.quantity = "Quantity is required";

        if (!purchase.purchaseAmount)
            validationErrors.purchaseAmount = "Purchase Amount is required";

        if (!purchase.purchaseDate)
            validationErrors.purchaseDate = "Purchase Date is required";

        setErrors(validationErrors);

        return Object.keys(validationErrors).length === 0;

    };



    const handleSave = async () => {

        setMessage("");

        if (!validate()) {

            return;

        }

        try {

          const response = await savePurchase(purchase);

// Show toast
setMessage(response.data.message);

// Hide toast after 3 seconds
setTimeout(() => {
    setMessage("");
}, 3000);

// Clear form
setPurchase({

    vendorName: "",

    materialCategoryId: "",

    materialTypeId: "",

    brandName: "",

    unitId: "",

    quantity: "",

    purchaseAmount: "",

    purchaseDate: ""

});

setUnits([]);

setMaterialTypes([]);

setErrors({});

        }

        catch (error) {

            console.log(error);

            if (error.response &&
                error.response.data &&
                error.response.data.errors) {

                setErrors(error.response.data.errors);

            }

            else {

                alert("Unable to save purchase");

            }

        }

    };
        return (

        <div>

            <h2>Add Purchase Entry</h2>

            <hr />

           {message && (

<div className="toast">

    <span className="toast-icon">✅</span>

    <span>{message}</span>

</div>

)}

            <div className="form-grid">

                {/* Vendor */}

                <div className="form-group">

                    <label>Vendor Name</label>

                    <select
                        name="vendorName"
                        value={purchase.vendorName}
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



                {/* Material Category */}

                <div className="form-group">

                    <label>Material Category</label>

                    <select
                        name="materialCategoryId"
                        value={purchase.materialCategoryId}
                        onChange={handleChange}
                    >

                        <option value="">
                            Select Category
                        </option>

                        {

                            categories.map((category) => (

                                <option
                                    key={category.categoryId}
                                    value={category.categoryId}
                                >

                                    {category.categoryName}

                                </option>

                            ))

                        }

                    </select>

                    <span className="error">

                        {errors.materialCategoryId}

                    </span>

                </div>



                {/* Material Type */}

                <div className="form-group">

                    <label>Material Type</label>

                    <select
                        name="materialTypeId"
                        value={purchase.materialTypeId}
                        onChange={handleChange}
                    >

                        <option value="">
                            Select Material Type
                        </option>

                        {

                            materialTypes.map((type) => (

                                <option
                                    key={type.typeId}
                                    value={type.typeId}
                                >

                                    {type.typeName}

                                </option>

                            ))

                        }

                    </select>

                    <span className="error">

                        {errors.materialTypeId}

                    </span>

                </div>



                {/* Unit */}

                <div className="form-group">

                    <label>Unit</label>

                    <select
                        name="unitId"
                        value={purchase.unitId}
                        onChange={handleChange}
                    >

                        <option value="">
                            Select Unit
                        </option>

                        {

                            units.map((unit) => (

                                <option
                                    key={unit.unitId}
                                    value={unit.unitId}
                                >

                                    {unit.unitName}

                                </option>

                            ))

                        }

                    </select>

                    <span className="error">

                        {errors.unitId}

                    </span>

                </div>
                                {/* Brand Name */}

                <div className="form-group">

                    <label>Brand Name</label>

                    <input
                        type="text"
                        name="brandName"
                        value={purchase.brandName}
                        onChange={handleChange}
                        placeholder="Enter Brand Name"
                    />

                    <span className="error">
                        {errors.brandName}
                    </span>

                </div>


                {/* Quantity */}

                <div className="form-group">

                    <label>Quantity</label>

                    <input
                        type="number"
                        name="quantity"
                        value={purchase.quantity}
                        onChange={handleChange}
                        placeholder="Enter Quantity"
                    />

                    <span className="error">
                        {errors.quantity}
                    </span>

                </div>


                {/* Purchase Amount */}

                <div className="form-group">

                    <label>Purchase Amount</label>

                    <input
                        type="number"
                        name="purchaseAmount"
                        value={purchase.purchaseAmount}
                        onChange={handleChange}
                        placeholder="Enter Purchase Amount"
                    />

                    <span className="error">
                        {errors.purchaseAmount}
                    </span>

                </div>


                {/* Purchase Date */}

                <div className="form-group">

                    <label>Purchase Date</label>

                    <input
                        type="date"
                        name="purchaseDate"
                        value={purchase.purchaseDate}
                        onChange={handleChange}
                    />

                    <span className="error">
                        {errors.purchaseDate}
                    </span>

                </div>

            </div>


            <button
                className="saveBtn"
                onClick={handleSave}
            >
                Save Purchase
            </button>

                    </div>

    );

}

export default PurchaseEntry;