import axios from "axios";

const getMonthlyJoined = async () => {
    try {
        const response = await axios.get('http://localhost:4000/members/monthly-member', { withCredentials: true });
        console.log(response)
        return response.data;
    } catch (error) {
        console.error("Error fetching monthly joined members:", error);
        throw error;
    }
}

const threeDayExpire = async () => {
    try {
        const response = await axios.get('http://localhost:4000/members/three-days-expire', { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error("Error fetching 3 days expire data:", error);
        throw error;
    }   
    
}


const fourToSevenDaysExpire = async () => {
    try {
        const response = await axios.get('http://localhost:4000/members/four-to-seven-days-expire', { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error("Error fetching 4-7 days expire data:", error);
        throw error;
    }
}

const expired = async () => {
    try {
        const response = await axios.get('http://localhost:4000/members/expired-member', { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error("Error fetching expired data:", error);
        throw error;
    }
}
const inActiveMembers = async () => {
    try {
        const response = await axios.get('http://localhost:4000/members/inactive-member', { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
}

export { getMonthlyJoined, threeDayExpire, fourToSevenDaysExpire, expired, inActiveMembers };