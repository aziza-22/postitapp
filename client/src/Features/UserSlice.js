import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { UsersData } from "../Exampledata";
import axios from "axios";
const initialState = {
  user: {},

  isLoading: false,

  isSuccess: false,

  isError: false,
};

//const initialState = { value: UsersData };

//Create the thunk
export const registerUser = createAsyncThunk(
  "users/registerUser",
  async (userData) => {
    try {
      const response = axios.post("http://localhost:3001/registerUser", {
        name: userData.name,

        email: userData.email,

        password: userData.password,
      });
      const user = response.data.user;
    } catch (error) {
      console.log(error);
    }
  }
);
export const login = createAsyncThunk("users/login", async (userData) => {
  try {
    const response = await axios.post("http://localhost:3001/login", {
      email: userData.email,

      password: userData.password,
    });

    const user = response.data.user;

    console.log(response);

    return user;
  } catch (error) {
    //handle the error

    const errorMessage = "Invalid credentials";

    alert(errorMessage);

    throw new Error(errorMessage);
  }
});
export const logout = createAsyncThunk("/users/logout", async () => {
  try {
    // Send a request to your server to log the user out

    const response = await axios.post("http://localhost:3001/logout");
  } catch (error) {}
});

export const userSlice = createSlice({
  name: "users", //name of the state
  initialState, // initial value of the state
  // reducers: {
  //   addUser: (state, action) => {
  //     state.value.push(action.payload);
  //   },
  //   deleteUser: (state, action) => {
  //     state.value = state.value.filter((user) => user.email !== action.payload);
  //   },
  //   updateUser: (state, action) => {
  //     state.value.map((user) => {
  //       //iterate the  array and compare the email with the email from the payload
  //       if (user.email === action.payload.email) {
  //         user.name = action.payload.name;
  //         user.password = action.payload.password;
  //       }
  //     });
  //   },
  // },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = true;
      })

      .addCase(registerUser.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isSuccess = true;
      })

      .addCase(login.rejected, (state) => {
        state.isLoading = false;
      })

      //Asynchronous actions that update the state directly,

      .addCase(logout.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(logout.fulfilled, (state) => {
        // Clear user data or perform additional cleanup if needed

        state.user = {};

        state.isLoading = false;

        state.isSuccess = false;
      })

      .addCase(logout.rejected, (state) => {
        state.isLoading = false;

        state.isError = true;
      });
  },
});

export const { addUser, deleteUser, updateUser } = userSlice.actions;

export default userSlice.reducer;
