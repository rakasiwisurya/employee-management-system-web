import CButton from "@/components/CButton";
import Loading from "@/components/Loading";
import { TEmployeeEdit } from "@/types/employee";
import { TModalEdit } from "@/types/global";
import { Form, Input, InputNumber, Modal } from "antd";
import useModalEditDashboard from "./useModalEditDashboard";

const ModalEditDashboard = ({
  id,
  isModalOpen,
  onCancel,
  refreshData,
}: TModalEdit) => {
  const { form, isEmployeeLoading, isEmployeeUpdateLoading, onSubmit } =
    useModalEditDashboard({
      id,
      isModalOpen,
      onCancel,
      refreshData,
    });

  return (
    <Modal
      title="Edit Employee"
      open={isModalOpen}
      onCancel={onCancel}
      destroyOnHidden
      closable
      centered
      footer={
        isEmployeeLoading
          ? null
          : [
              <CButton btnType="default" key="cancel" onClick={onCancel}>
                Cancel
              </CButton>,
              <CButton
                data-testid="update-employee-button"
                btnType="primary"
                form="editForm"
                key="submit"
                htmlType="submit"
                loading={isEmployeeUpdateLoading}
              >
                Update
              </CButton>,
            ]
      }
    >
      <Form id="editForm" form={form} layout="vertical" onFinish={onSubmit}>
        {isEmployeeLoading ? (
          <Loading />
        ) : (
          <>
            <Form.Item<TEmployeeEdit>
              name="name"
              label="Employee Name"
              className="mb-5"
              rules={[
                {
                  required: true,
                  message: "Please input employee name!",
                },
              ]}
            >
              <Input placeholder="Employee Name" />
            </Form.Item>

            <Form.Item<TEmployeeEdit>
              name="age"
              label="Employee Age"
              className="mb-5"
              rules={[
                {
                  required: true,
                  message: "Please input employee age!",
                },
              ]}
            >
              <InputNumber placeholder="Employee Age" className="w-full!" />
            </Form.Item>

            <Form.Item<TEmployeeEdit>
              name="position"
              label="Employee Position"
              className="mb-5"
              rules={[
                {
                  required: true,
                  message: "Please input employee position!",
                },
              ]}
            >
              <Input placeholder="Employee Position" />
            </Form.Item>

            <Form.Item<TEmployeeEdit>
              name="salary"
              label="Employee Salary"
              className="mb-5"
              rules={[
                {
                  required: true,
                  message: "Please input employee salary!",
                },
              ]}
            >
              <InputNumber prefix="Rp." className="w-full!" />
            </Form.Item>
          </>
        )}
      </Form>
    </Modal>
  );
};

export default ModalEditDashboard;
