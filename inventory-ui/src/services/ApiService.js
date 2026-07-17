import axios from "axios";

const BASE_URL = "http://localhost:8093";

/*
 * Vendor APIs
 */
console.log("ApiService Loaded");
export const getVendors = () => {
    return axios.get(`${BASE_URL}/vendors`);
};

/*
 * Material Category APIs
 */

export const getCategories = () => {
    return axios.get(`${BASE_URL}/categories`);
};

/*
 * Material Type + Unit APIs
 */

export const getUnitsAndTypes = (categoryId) => {

    return axios.post(
        `${BASE_URL}/getUnitAndTypeList`,
        {
            materialCategoryId: categoryId
        },
        {
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

};

/*
 * Save Purchase
 */

export const savePurchase = (purchaseBean) => {

    return axios.post(
        `${BASE_URL}/addPurchaseDetail`,
        purchaseBean,
        {
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

};

export const getPurchaseReport = (reportBean) => {
    return axios.post(
        `${BASE_URL}/report/controller/getPurchaseDetails`,
        reportBean,
        {
            headers: {
                "Content-Type": "application/json"
            }
        }
    );
};

