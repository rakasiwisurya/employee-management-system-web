import { rowHeight } from "@/assets/data/constants";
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
import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Space, Tooltip, UploadProps } from "antd";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FaPenToSquare, FaTrash } from "react-icons/fa6";

const useDashboard = () => {
  const [isModalAddOpen, setIsModalAddOpen] = useState(false);
  const [isModalEditOpen, setIsModalEditOpen] = useState(false);
  const [isModalDeleteOpen, setIsModalDeleteOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showProgress, setShowProgress] = useState(false);
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 50,
  });

  const dispatch = useAppDispatch();

  const {
    employees: data,
    isEmployeesLoading: isDataLoading,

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
          description: `CSV Import Finished, total rows: ${data.processed}`,
        });

        const timeout = setTimeout(() => {
          setShowProgress(false);
          setUploadProgress(0);
          clearTimeout(timeout);
        }, 800);

        getData();
      }
    };

    eventSource.onerror = () => {
      eventSource.close();
      notif.error({ description: "Import failed" });
    };
  };

  const columns = useMemo<ColumnDef<TEmployee>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Name",
      },
      {
        accessorKey: "age",
        header: "Age",
      },
      {
        accessorKey: "position",
        header: "Position",
      },
      {
        accessorKey: "salary",
        header: "Salary",
        cell: ({ getValue }) => formatToCurrency(getValue<number>()),
      },
      {
        accessorKey: "action",
        header: "Action",
        cell: ({ row }) => (
          <Space size="middle">
            <Tooltip title="Edit Data">
              <CButton
                data-testid="edit-modal-button"
                btnType="warning"
                icon={<FaPenToSquare />}
                onClick={() => onModalEdit(row.original.id)}
              />
            </Tooltip>

            <Tooltip title="Delete Data">
              <CButton
                data-testid="delete-modal-button"
                btnType="danger"
                icon={<FaTrash />}
                onClick={() => onConfirm(row.original.id)}
              />
            </Tooltip>
          </Space>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter, sorting, pagination },

    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,

    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const parentRef = useRef<HTMLDivElement>(null);
  const rows = table.getRowModel().rows;

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => rowHeight,
    overscan: rowHeight,
    initialOffset: 9 * rowHeight,
  });

  const getData = useCallback(() => dispatch(getEmployees()), [dispatch]);

  const onSearch = (value: string) => setGlobalFilter(value);
  const onClear = () => setGlobalFilter("");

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
    if (employeeDeleteSuccess) {
      onCancelDelete();
      getData();
      dispatch(resetDeleteEmployee());
    }
  }, [employeeDeleteSuccess, dispatch, getData, onCancelDelete]);

  return {
    pagination,
    parentRef,
    table,
    rows,
    virtualizer,
    props,
    uploadProgress,
    showProgress,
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
