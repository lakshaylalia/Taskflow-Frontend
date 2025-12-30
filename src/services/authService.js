import axios from "axios";

const BACKEND_URL = "http://localhost:3000/api/v1";

export async function login({ email, password }) {
  try {
    const res = await axios.post(`${BACKEND_URL}/auth/login`, {
      email,
      password,
    });
    return res.data;
  } catch (error) {
    console.error(error);
    throw new Error(
      error.response?.data?.message || "Invalid email or password"
    );
  }
}

export async function signup({
  firstName,
  lastName,
  email,
  password,
  contactNumber,
  employeeId,
}) {
  try {
    const res = await axios.post(`${BACKEND_URL}/auth/register`, {
      firstName,
      lastName,
      email,
      password,
      contactNumber,
      employeeId,
    });
    return res.data;
  } catch (error) {
    console.error(error);
    throw new Error(error.response?.data?.message || "Error signing up");
  }
}

export async function logout() {}

export async function googleAuth() {}

export async function githubAuth() {}
