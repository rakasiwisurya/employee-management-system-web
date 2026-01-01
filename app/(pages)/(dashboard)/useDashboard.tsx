import CButton from "@/components/CButton";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { formatToCurrency } from "@/libs/formatter";
import { notif } from "@/libs/notification";
import { requestApi } from "@/libs/requestApi";
import {
  deleteEmployee,
  getEmployees,
  resetDeleteEmployee,
  resetEmployees,
} from "@/redux/features/employeeSlice";
import { TEmployee } from "@/types/employee";
import { Space, TableProps, Tooltip, UploadProps } from "antd";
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
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showProgress, setShowProgress] = useState(false);

  const dispatch = useAppDispatch();

  const {
    employees,
    isEmployeesLoading,

    isEmployeeDeleteLoading,
    employeeDeleteSuccess,
  } = useAppSelector((state) => state.employee);

  const props: UploadProps = {
    name: "file",
    accept: ".csv",
    showUploadList: false,
    customRequest: async ({ file }) => {
      setShowProgress(true);

      const formData = new FormData();
      formData.append("file", file as File);

      const response = await requestApi({
        contentType: "formData",
        method: "post",
        endpoint: "/imports",
        body: formData,
      });

      const jobId = response.data.data.jobId;
      subscribeProgress(jobId);
    },
  };

  const subscribeProgress = (jobId: string) => {
    const eventSource = new EventSource(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}/ems/imports/${jobId}/stream`
    );

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);

      const percent = Math.min((data.processed / 5000) * 100, 100);

      setUploadProgress(Math.round(percent));

      if (data.status === "completed") {
        eventSource.close();

        notif.success({
          description: `CSV Import Finished, total rows: ${data.total}`,
        });

        const timeout = setTimeout(() => {
          setShowProgress(false);
          setUploadProgress(0);
          clearTimeout(timeout);
        }, 800);
      }
    };

    eventSource.onerror = () => {
      eventSource.close();
      notif.error({ description: "Import failed" });
    };
  };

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
    props,
    uploadProgress,
    showProgress,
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
