import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import {
  getEmployee,
  resetEmployee,
  resetUpdateEmployee,
  updateEmployee,
} from "@/redux/features/employeeSlice";
import { TEmployeeEdit } from "@/types/employee";
import { TUseModalEdit } from "@/types/global";
import { Form, FormProps } from "antd";
import dayjs from "dayjs";
import { useEffect } from "react";

const useModalEditDashboard = ({
  id,
  isModalOpen,
  onCancel,
  refreshData,
}: TUseModalEdit) => {
  const [form] = Form.useForm();

  const dispatch = useAppDispatch();

  const {
    isEmployeeLoading,
    employee,
    isEmployeeUpdateLoading,
    employeeUpdateSuccess,
  } = useAppSelector((state) => state.employee);

  const onSubmit: FormProps<TEmployeeEdit>["onFinish"] = (values) => {
    values.id = id!;
    dispatch(updateEmployee(values));
  };

  useEffect(() => {
    return () => {
      dispatch(resetUpdateEmployee());
      dispatch(resetEmployee());
    };
  }, [dispatch]);

  useEffect(() => {
    if (isModalOpen) form.resetFields();
  }, [isModalOpen, dispatch]);

  useEffect(() => {
    if (id) dispatch(getEmployee({ id }));
  }, [id, dispatch]);

  useEffect(() => {
    if (!isEmployeeLoading && employee) form.setFieldsValue(employee);
  }, [form, employee, isEmployeeLoading]);

  useEffect(() => {
    if (employeeUpdateSuccess) {
      refreshData();
      dispatch(resetUpdateEmployee());
      onCancel();
    }
  }, [employeeUpdateSuccess, dispatch, refreshData, onCancel]);

  return {
    form,
    isEmployeeLoading,
    isEmployeeUpdateLoading,
    onSubmit,
  };
};

export default useModalEditDashboard;
