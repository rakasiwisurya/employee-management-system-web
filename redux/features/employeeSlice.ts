import { notif } from "@/libs/notification";
import { requestApi } from "@/libs/requestApi";
import { TEmployee, TEmployeeState } from "@/types/employee";
import { TAsyncThunkPayload } from "@/types/redux";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const addEmployee = createAsyncThunk(
  "employee/addEmployee",
  async (payload: TAsyncThunkPayload, thunkAPI) => {
    try {
      const response = await requestApi({
        method: "post",
        endpoint: `/employees`,
        body: payload,
      });

      return response.data;
    } catch (error: any) {
      console.error(error);
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || error.message
      );
    }
  }
);

export const getEmployees = createAsyncThunk(
  "employee/getEmployees",
  async (_, thunkAPI) => {
    try {
      const response = await requestApi({
        method: "get",
        endpoint: `/employees`,
      });

      return response.data;
    } catch (error: any) {
      console.error(error);
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || error.message
      );
    }
  }
);

export const getEmployee = createAsyncThunk(
  "employee/getEmployee",
  async (payload: TAsyncThunkPayload, thunkAPI) => {
    try {
      const { id } = payload;

      const response = await requestApi({
        method: "get",
        endpoint: `/employees/${id}`,
      });

      return response.data;
    } catch (error: any) {
      console.error(error);
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || error.message
      );
    }
  }
);

export const updateEmployee = createAsyncThunk(
  "employee/updateEmployee",
  async (payload: TAsyncThunkPayload, thunkAPI) => {
    try {
      const { id, ...data } = payload;

      const response = await requestApi({
        method: "put",
        endpoint: `/employees/${id}`,
        body: data,
      });

      return response.data;
    } catch (error: any) {
      console.error(error);
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || error.message
      );
    }
  }
);

export const deleteEmployee = createAsyncThunk(
  "employee/deleteEmployee",
  async (payload: TAsyncThunkPayload, thunkAPI) => {
    try {
      const { id } = payload;

      const response = await requestApi({
        method: "delete",
        endpoint: `/employees/${id}`,
        body: payload,
      });

      return response.data;
    } catch (error: any) {
      console.error(error);
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || error.message
      );
    }
  }
);

const initialState: TEmployeeState = {
  employees: [],
  isEmployeesLoading: true,
  employeesSuccess: null,
  employeesError: null,

  employee: null,
  isEmployeeLoading: true,
  employeeSuccess: null,
  employeeError: null,

  isEmployeeAddLoading: false,
  employeeAddSuccess: null,
  employeeAddError: null,

  isEmployeeUpdateLoading: false,
  employeeUpdateSuccess: null,
  employeeUpdateError: null,

  isEmployeeDeleteLoading: false,
  employeeDeleteSuccess: null,
  employeeDeleteError: null,
};

const employeeSlice = createSlice({
  name: "employee",
  initialState,
  reducers: {
    setEmployee: (state, action) => {
      state.employee = action.payload;
    },
    resetAddEmployee: (state) => {
      state.isEmployeeAddLoading = false;
      state.employeeAddSuccess = null;
      state.employeeAddError = null;
    },
    resetEmployees: (state) => {
      state.employees = [];

      state.isEmployeesLoading = true;
      state.employeesSuccess = null;
      state.employeesError = null;
    },
    resetEmployee: (state) => {
      state.employee = null;

      state.isEmployeeLoading = true;
      state.employeeSuccess = null;
      state.employeeError = null;
    },
    resetUpdateEmployee: (state) => {
      state.isEmployeeUpdateLoading = false;
      state.employeeUpdateSuccess = null;
      state.employeeUpdateError = null;
    },
    resetDeleteEmployee: (state) => {
      state.isEmployeeDeleteLoading = false;
      state.employeeDeleteSuccess = null;
      state.employeeDeleteError = null;
    },
  },
  extraReducers: (builder) => {
    return builder
      .addCase(addEmployee.pending, (state) => {
        state.employeeAddSuccess = null;
        state.employeeAddError = null;
        state.isEmployeeAddLoading = true;
      })
      .addCase(addEmployee.rejected, (state, action) => {
        state.employeeAddError = action.payload;
        state.isEmployeeAddLoading = false;
      })
      .addCase(addEmployee.fulfilled, (state, action) => {
        notif.success({ description: action.payload?.message || "Success" });

        state.employeeAddSuccess = action.payload?.message;
        state.isEmployeeAddLoading = false;
      })

      .addCase(getEmployees.pending, (state) => {
        state.employeesSuccess = null;
        state.employeesError = null;
        state.isEmployeesLoading = true;
      })
      .addCase(getEmployees.rejected, (state, action) => {
        state.employeesError = action.payload;
        state.isEmployeesLoading = false;
      })
      .addCase(getEmployees.fulfilled, (state, action) => {
        const { data } = action.payload;

        state.employees = data?.records?.map((item: TEmployee) => ({
          ...item,
          key: `employee-${item.id}`,
        }));

        state.employeesSuccess = action.payload?.message;
        state.isEmployeesLoading = false;
      })

      .addCase(getEmployee.pending, (state) => {
        state.employeeSuccess = null;
        state.employeeError = null;
        state.isEmployeeLoading = true;
      })
      .addCase(getEmployee.rejected, (state, action) => {
        state.employeeError = action.payload;
        state.isEmployeeLoading = false;
      })
      .addCase(getEmployee.fulfilled, (state, action) => {
        state.employee = action.payload.data;
        state.employeeSuccess = action.payload?.message;
        state.isEmployeeLoading = false;
      })

      .addCase(updateEmployee.pending, (state) => {
        state.employeeUpdateSuccess = null;
        state.employeeUpdateError = null;
        state.isEmployeeUpdateLoading = true;
      })
      .addCase(updateEmployee.rejected, (state, action) => {
        state.employeeUpdateError = action.payload;
        state.isEmployeeUpdateLoading = false;
      })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        notif.success({ description: action.payload?.message || "Success" });

        state.employeeUpdateSuccess = action.payload?.message;
        state.isEmployeeUpdateLoading = false;
      })

      .addCase(deleteEmployee.pending, (state) => {
        state.employeeDeleteSuccess = null;
        state.employeeDeleteError = null;
        state.isEmployeeDeleteLoading = true;
      })
      .addCase(deleteEmployee.rejected, (state, action) => {
        state.employeeDeleteError = action.payload;
        state.isEmployeeDeleteLoading = false;
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        notif.success({ description: action.payload?.message || "Success" });

        state.employeeDeleteSuccess = action.payload?.message;
        state.isEmployeeDeleteLoading = false;
      });
  },
});

export const {
  setEmployee,
  resetEmployees,
  resetEmployee,
  resetAddEmployee,
  resetUpdateEmployee,
  resetDeleteEmployee,
} = employeeSlice.actions;
export const employeeReducer = employeeSlice.reducer;
