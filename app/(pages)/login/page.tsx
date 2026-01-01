"use client";

import CButton from "@/components/CButton";
import { TFormLogin } from "@/types/login";
import { Card, Flex, Form, Input, Space, Typography } from "antd";
import { FaEnvelope, FaLock } from "react-icons/fa";
import useLogin from "./useLogin";

const Login = () => {
  const { isLoginLoading, onLogin } = useLogin();

  return (
    <div className="bg-auth">
      <Form onFinish={onLogin}>
        <Flex justify="center" align="center" className="w-full h-screen">
          <Card className="w-80">
            <Flex justify="center" className="mb-5!">
              <Typography.Title level={1}>EMS</Typography.Title>
            </Flex>

            <Form.Item<TFormLogin>
              name="email"
              className="mb-5"
              rules={[
                {
                  required: true,
                  message: "Please input your email!",
                },
              ]}
            >
              <Space.Compact className="w-full">
                <Space.Addon>
                  <FaEnvelope />
                </Space.Addon>
                <Input
                  data-testid="email-input"
                  type="email"
                  placeholder="Email"
                />
              </Space.Compact>
            </Form.Item>
            <Form.Item<TFormLogin>
              name="password"
              className="mb-3"
              rules={[
                {
                  required: true,
                  message: "Please input your password!",
                },
              ]}
            >
              <Space.Compact className="w-full">
                <Space.Addon>
                  <FaLock />
                </Space.Addon>
                <Input.Password
                  data-testid="password-input"
                  placeholder="Password"
                />
              </Space.Compact>
            </Form.Item>

            <Form.Item className="mb-0">
              <CButton
                data-testid="login-button"
                btnType="primary"
                htmlType="submit"
                loading={isLoginLoading}
                className="mb-3"
                block
              >
                Login
              </CButton>
            </Form.Item>
          </Card>
        </Flex>
      </Form>
    </div>
  );
};

export default Login;
