import CButton from "@/components/CButton";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { formatToCurrency } from "@/libs/formatter";
import {
  deleteEmployee,
  getEmployees,
  resetDeleteEmployee,
  resetEmployees,
} from "@/redux/features/employeeSlice";
import { TEmployee } from "@/types/employee";
import { Space, TableProps, Tooltip } from "antd";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FaPenToSquare, FaTrash } from "react-icons/fa6";

const useDashboard = () => {
  const [data, setData] = useState<TEmployee[]>([]);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [isModalAddOpen, setIsModalAddOpen] = useState(false);
  const [isModalEditOpen, setIsModalEditOpen] = useState(false);
  const [isModalDeleteOpen, setIsModalDeleteOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const dispatch = useAppDispatch();

  const {
    employees,
    isEmployeesLoading,

    isEmployeeDeleteLoading,
    employeeDeleteSuccess,
  } = useAppSelector((state) => state.employee);

  const columns: TableProps<TEmployee>["columns"] = useMemo(
    () => [
      {
        title: "Name",
        dataIndex: "name",
        key: "name",
      },
      {
        title: "Age",
        dataIndex: "age",
        key: "age",
      },
      {
        title: "Position",
        dataIndex: "position",
        key: "position",
      },
      {
        title: "Salary",
        dataIndex: "salary",
        key: "salary",
        render: (text) => formatToCurrency(text),
      },
      {
        title: "Action",
        key: "action",
        width: 115,
        fixed: "right",
        render: (_, record) => (
          <Space size="middle">
            <Tooltip title="Edit Data">
              <CButton
                btnType="warning"
                icon={<FaPenToSquare />}
                onClick={() => onModalEdit(record.id)}
              />
            </Tooltip>

            <Tooltip title="Delete Data">
              <CButton
                btnType="danger"
                icon={<FaTrash />}
                onClick={() => onConfirm(record.id)}
              />
            </Tooltip>
          </Space>
        ),
      },
    ],
    []
  );

  const getData = useCallback(() => dispatch(getEmployees()), [dispatch]);

  const onSearch = (value: string) => {
    const filteredData = data.filter((employee) =>
      employee.name.toLowerCase().includes(value.toLowerCase())
    );
    setData(filteredData);
  };
  const onClear = () => setData(employees);

  const onModalEdit = (id: string) => {
    setEditId(id);
    setIsModalEditOpen(true);
  };

  const onConfirm = (id: string) => {
    setDeleteId(id);
    setIsModalDeleteOpen(true);
  };

  const onCancelAdd = () => setIsModalAddOpen(false);

  const onCancelEdit = () => {
    setIsModalEditOpen(false);
    setEditId(null);
  };

  const onCancelDelete = useCallback(() => {
    setIsModalDeleteOpen(false);
    setDeleteId(null);
  }, []);

  const onDelete = () => {
    dispatch(deleteEmployee({ id: deleteId }));
  };

  useEffect(() => {
    getData();

    return () => {
      dispatch(resetEmployees());
    };
  }, [dispatch, getData]);

  useEffect(() => {
    if (!isEmployeesLoading) {
      setData(employees);
      setIsDataLoading(false);
    }
  }, [isEmployeesLoading, employees]);

  useEffect(() => {
    if (employeeDeleteSuccess) {
      onCancelDelete();
      getData();
      dispatch(resetDeleteEmployee());
    }
  }, [employeeDeleteSuccess, dispatch, getData, onCancelDelete]);

  return {
    columns,
    data,
    editId,
    isDataLoading,
    isEmployeeDeleteLoading,
    isModalAddOpen,
    isModalEditOpen,
    isModalDeleteOpen,
    getData,
    onCancelAdd,
    onCancelEdit,
    onCancelDelete,
    onDelete,
    onSearch,
    onClear,
    setIsModalAddOpen,
  };
};

export default useDashboard;
