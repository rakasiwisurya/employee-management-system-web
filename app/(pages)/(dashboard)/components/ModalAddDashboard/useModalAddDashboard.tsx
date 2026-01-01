import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { addEmployee, resetAddEmployee } from "@/redux/features/employeeSlice";
import { TEmployeeAdd } from "@/types/employee";
import { TUseModalAdd } from "@/types/global";
import { FormProps } from "antd";
import { useForm } from "antd/es/form/Form";
import { useEffect, useState } from "react";

const useModalAddDashboard = ({
  isModalOpen,
  onCancel,
  refreshData,
}: TUseModalAdd) => {
  const [form] = useForm();

  const dispatch = useAppDispatch();

  const { isEmployeeAddLoading, employeeAddSuccess } = useAppSelector(
    (state) => state.employee
  );

  const onSubmit: FormProps<TEmployeeAdd>["onFinish"] = (values) => {
    dispatch(addEmployee(values));
  };

  useEffect(() => {
    return () => {
      dispatch(resetAddEmployee());
    };
  }, [dispatch]);

  useEffect(() => {
    if (isModalOpen) form.resetFields();
  }, [isModalOpen]);

  useEffect(() => {
    if (employeeAddSuccess) {
      form.resetFields();
      refreshData();
      dispatch(resetAddEmployee());
      onCancel();
    }
  }, [employeeAddSuccess, dispatch, refreshData, onCancel]);

  return {
    form,
    isEmployeeAddLoading,
    onSubmit,
  };
};

export default useModalAddDashboard;
