// axios is used to create the web client that is responsible to handle the http request
import axios from "axios";

const API_URL = "http://localhost:8080/api/qna/ask";

export const fetchchatResponse = async (formData) => {  // Change parameter name
    try {
        const response = await axios.post(API_URL, {
            age: formData.age,
            bp: formData.bp, 
            sugar: formData.sugar,
            sleep: formData.sleep,
            activity: formData.activity,
            diet: formData.diet
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching response:", error);
        throw error;
    }
};