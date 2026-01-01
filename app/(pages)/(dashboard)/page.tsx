"use client";

import CButton from "@/components/CButton";
import ModalConfirmation from "@/components/ModalConfirmation";
import Navbar from "@/components/Navbar";
import { flexRender } from "@tanstack/react-table";
import {
  Col,
  Divider,
  Input,
  Layout,
  Progress,
  Row,
  Typography,
  Upload,
} from "antd";
import { AiFillCaretDown, AiFillCaretUp } from "react-icons/ai";
import { FaPlus } from "react-icons/fa";
import ModalAddDashboard from "./components/ModalAddDashboard";
import ModalEditDashboard from "./components/ModalEditDashboard";
import useDashboard from "./useDashboard";
import Loading from "@/components/Loading";

const { Content, Footer } = Layout;

const Dashboard = () => {
  const {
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
  } = useDashboard();

  return (
    <Layout className="min-h-screen">
      <Navbar />
      <Content style={{ margin: "88px 16px 0" }}>
        <div className="p-6 h-full bg-white">
          <Row gutter={[15, 15]}>
            <Col xs={24} md={8} className="text-center md:text-left">
              <Typography.Text className="text-(--primary-color) text-[23px] font-bold">
                Employee Management
              </Typography.Text>
            </Col>
            <Col
              xs={24}
              md={{ span: 8, offset: 8 }}
              className="flex! justify-end"
            >
              <CButton
                data-testid="add-modal-button"
                btnType="primary"
                onClick={() => setIsModalAddOpen(true)}
                className="xs:w-full! md:w-22!"
              >
                <FaPlus className="mr-2" />
                Add
              </CButton>
            </Col>
          </Row>
          <Divider />
          <Row style={{ marginBottom: 20 }}>
            <Col xs={24} md={10} lg={7}>
              <Upload {...props}>
                <CButton btnType="primary">Upload CSV</CButton>
              </Upload>
              {showProgress && (
                <Progress
                  percent={uploadProgress}
                  status={uploadProgress >= 100 ? "success" : "active"}
                  showInfo
                />
              )}
            </Col>
            <Col
              xs={24}
              md={{ offset: 4, span: 10 }}
              lg={{ offset: 10, span: 7 }}
            >
              <Input.Search
                data-testid="search-input"
                placeholder="Search"
                onSearch={onSearch}
                onClear={onClear}
                enterButton
                allowClear
              />
            </Col>
          </Row>

          <div>
            <div
              ref={parentRef}
              className="h-125 overflow-auto rounded border border-gray-400"
            >
              {isDataLoading ? (
                <Loading />
              ) : (
                <div style={{ height: `${virtualizer.getTotalSize()}px` }}>
                  <table className="w-full table-fixed border-collapse table-striped-rows">
                    <thead className="sticky top-0 z-10 bg-gray-100">
                      {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                          {headerGroup.headers.map((header) => {
                            const accessorKey =
                              "accessorKey" in header.column.columnDef
                                ? header.column.columnDef.accessorKey
                                : undefined;

                            return (
                              <th
                                data-testid={
                                  accessorKey === "name"
                                    ? "name-column-table"
                                    : undefined
                                }
                                key={header.id}
                                colSpan={header.colSpan}
                                style={{ width: header.getSize() }}
                                className="px-5 py-4 text-center text-sm font-semibold"
                              >
                                {header.isPlaceholder ? null : (
                                  <div
                                    {...{
                                      className: header.column.getCanSort()
                                        ? "cursor-pointer select-none"
                                        : "",
                                      onClick:
                                        header.column.getToggleSortingHandler(),
                                    }}
                                  >
                                    {flexRender(
                                      header.column.columnDef.header,
                                      header.getContext()
                                    )}
                                    {{
                                      asc: (
                                        <span>
                                          {" "}
                                          <AiFillCaretUp className="text-xs text-gray-600 inline" />
                                        </span>
                                      ),
                                      desc: (
                                        <span>
                                          {" "}
                                          <AiFillCaretDown className="text-xs text-gray-600 inline" />
                                        </span>
                                      ),
                                    }[header.column.getIsSorted() as string] ??
                                      null}
                                  </div>
                                )}
                              </th>
                            );
                          })}
                        </tr>
                      ))}
                    </thead>
                    <tbody>
                      {virtualizer
                        .getVirtualItems()
                        .map((virtualRow, index) => {
                          const row = rows[virtualRow.index];
                          return (
                            <tr
                              key={row.id}
                              style={{
                                height: `${virtualRow.size}px`,
                                transform: `translateY(${
                                  virtualRow.start - index * virtualRow.size
                                }px)`,
                              }}
                            >
                              {row.getVisibleCells().map((cell) => {
                                return (
                                  <td
                                    key={cell.id}
                                    className="px-5 py-4 text-center"
                                  >
                                    {flexRender(
                                      cell.column.columnDef.cell,
                                      cell.getContext()
                                    )}
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center gap-3 text-sm">
              <button
                data-testid="prev-table-button"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="rounded border px-3 py-1 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                Prev
              </button>

              <span data-testid="page-number">
                Page {pagination.pageIndex + 1} of {table.getPageCount()}
              </span>

              <button
                data-testid="next-table-button"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="rounded border px-3 py-1 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>

          <ModalAddDashboard
            isModalOpen={isModalAddOpen}
            onCancel={onCancelAdd}
            refreshData={getData}
          />

          <ModalEditDashboard
            isModalOpen={isModalEditOpen}
            onCancel={onCancelEdit}
            refreshData={getData}
            id={editId}
          />

          <ModalConfirmation
            title="Confirmation Delete"
            open={isModalDeleteOpen}
            onCancel={onCancelDelete}
            cancelText="Cancel"
            onSuccess={onDelete}
            successText="Delete"
            successButtonProps={{ danger: true }}
            successLoading={isEmployeeDeleteLoading}
          >
            Are you sure want to delete?
          </ModalConfirmation>
        </div>
      </Content>
      <Footer className="text-center">Employee Management System ©2025</Footer>
    </Layout>
  );
};

export default Dashboard;
