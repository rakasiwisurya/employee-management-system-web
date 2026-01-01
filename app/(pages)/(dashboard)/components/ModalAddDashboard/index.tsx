import { DatePicker, Form, Input, InputNumber, Modal, Select } from "antd";
import useModalAddDashboard from "./useModalAddDashboard";
import { TModalAdd } from "@/types/global";
import CButton from "@/components/CButton";
import { TEmployeeAdd } from "@/types/employee";

const ModalAddDashboard = ({
  isModalOpen,
  onCancel,
  refreshData,
}: TModalAdd) => {
  const { form, isEmployeeAddLoading, onSubmit } = useModalAddDashboard({
    isModalOpen,
    onCancel,
    refreshData,
  });

  return (
    <>
      <Modal
        title="Add Employee"
        open={isModalOpen}
        onCancel={onCancel}
        destroyOnHidden
        closable
        centered
        footer={[
          <CButton btnType="default" key="cancel" onClick={onCancel}>
            Cancel
          </CButton>,
          <CButton
            data-testid="add-employee-button"
            btnType="primary"
            form="addForm"
            key="submit"
            htmlType="submit"
            loading={isEmployeeAddLoading}
          >
            Add
          </CButton>,
        ]}
      >
        <Form id="addForm" layout="vertical" form={form} onFinish={onSubmit}>
          <Form.Item<TEmployeeAdd>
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

          <Form.Item<TEmployeeAdd>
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

          <Form.Item<TEmployeeAdd>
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

          <Form.Item<TEmployeeAdd>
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
        </Form>
      </Modal>
    </>
  );
};

export default ModalAddDashboard;
