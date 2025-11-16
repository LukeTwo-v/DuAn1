import API from "./api"; // file API bạn đã tạo sẵn

const CONTEXT_API = "/contexts";

export const getAllContexts = async () => {
  try {
    const response = await API.get(CONTEXT_API);
    return response.data;
  } catch (error) {
    console.error("Error fetching contexts:", error);
    throw error;
  }
};

export const getContextById = async (id) => {
  try {
    const response = await API.get(`${CONTEXT_API}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching context ${id}:`, error);
    throw error;
  }
};

export const createContext = async (contextData) => {
  try {
    const response = await API.post(CONTEXT_API, contextData);
    return response.data;
  } catch (error) {
    console.error("Error creating context:", error);
    throw error;
  }
};

export const updateContext = async (id, contextData) => {
  try {
    const response = await API.put(`${CONTEXT_API}/${id}`, contextData);
    return response.data;
  } catch (error) {
    console.error(`Error updating context ${id}:`, error);
    throw error;
  }
};

export const deleteContext = async (id) => {
  try {
    await API.delete(`${CONTEXT_API}/${id}`);
  } catch (error) {
    console.error(`Error deleting context ${id}:`, error);
    throw error;
  }
};
